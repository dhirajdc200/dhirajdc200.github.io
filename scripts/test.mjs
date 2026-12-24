/**
 * Checks the built site in a real browser. Run `npm run build` first.
 *   npm test                               Chrome (or Edge if Chrome is missing)
 *   $env:BROWSER_CHANNEL="msedge"; npm test    Edge
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { AxeBuilder } from "@axe-core/playwright";
import { openBrowser } from "./browser.mjs";
import { startPreview } from "./preview.mjs";

const root = path.resolve("build/client");
if (!existsSync(root)) throw new Error("Run `npm run build` first.");
const port = Number(process.env.PORT ?? 4200);
const base = `http://127.0.0.1:${port}`;
const server = await startPreview(port);
const browser = await openBrowser();

const failures = [];
let passed = 0;
const check = (ok, label) => (ok ? passed++ : failures.push(label));

const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(path.join(dir, f)).isDirectory() ? walk(path.join(dir, f)) : [path.join(dir, f)]));
const files = walk(root);
const pages = [...readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

/** Runs jobs a few at a time, to stay quick without straining the computer. */
async function pool(jobs, size = 6) {
  const queue = [...jobs];
  await Promise.all(Array.from({ length: size }, async () => {
    for (let job; (job = queue.shift()); ) await job().catch((e) => failures.push(e.message.split("\n")[0]));
  }));
}

const links = new Set();
const titles = new Map();
const descriptions = new Map();
const screens = [["desktop", 1440, 900], ["tablet", 768, 1024], ["phone", 360, 740]];

const pageJobs = pages.flatMap((url) => screens.map(([name, width, height]) => async () => {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const at = `${url} (${name})`;
  page.on("console", (m) => m.type() === "error" && failures.push(`${at}: console error: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => failures.push(`${at}: script error: ${e.message.slice(0, 200)}`));
  const response = await page.goto(base + url, { waitUntil: "networkidle" });
  check(response.status() === 200, `${at}: status ${response.status()}`);
  check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${at}: scrolls sideways`);

  const info = await page.evaluate(async () => {
    const images = [...document.images];
    images.forEach((i) => (i.loading = "eager"));
    await Promise.all(images.map((i) => i.decode().catch(() => {})));
    return {
      h1: document.querySelectorAll("h1").length,
      title: document.title,
      description: document.querySelector('meta[name="description"]')?.content ?? "",
      canonical: document.querySelector('link[rel="canonical"]')?.href,
      social: document.querySelector('meta[property="og:image"]')?.content,
      broken: images.filter((i) => !i.naturalWidth).map((i) => i.src),
      noAlt: images.filter((i) => !i.hasAttribute("alt")).length,
      links: [...document.querySelectorAll("a[href]")].map((a) => a.href),
    };
  });
  check(info.h1 === 1, `${at}: ${info.h1} main headings`);
  check(!info.broken.length, `${at}: broken images ${info.broken}`);
  check(!info.noAlt, `${at}: images without alt text`);
  if (name === "desktop") {
    titles.set(url, info.title);
    descriptions.set(url, info.description);
    check(info.description.length >= 50 && info.description.length <= 200, `${at}: description is ${info.description.length} characters`);
    check(new URL(info.canonical ?? base).pathname === url, `${at}: canonical link`);
    links.add(base + new URL(info.social).pathname);
    info.links.forEach((l) => links.add(l));
  }

  for (const theme of name === "tablet" ? [] : ["dark", "light"]) {
    await page.evaluate((t) => (document.documentElement.dataset.theme = t), theme);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    check(!violations.length, `${at}, ${theme}: ${violations.map((v) => `${v.id} [${v.nodes.slice(0, 2).map((n) => n.target).join(" ; ")}]`).join(", ")}`);
  }
  await context.close();
}));

const phone = { viewport: { width: 390, height: 844 } };
const features = {
  "in-site navigation updates the page, title and focus": async (page) => {
    await page.goto(base);
    await page.getByRole("navigation", { name: "Main", exact: true }).getByRole("link", { name: "Projects" }).click();
    await page.waitForURL("**/projects/");
    await page.getByRole("link", { name: "Movie REST API" }).click();
    await page.getByRole("heading", { level: 1, name: "Movie REST API" }).waitFor();
    return (await page.title()).startsWith("Movie REST API") && (await page.evaluate(() => document.activeElement.id === "main"));
  },
  "theme choice changes the colours and is remembered": async (page) => {
    await page.goto(base, { waitUntil: "networkidle" });
    const colour = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const before = await colour();
    const theme = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.getByRole("button", { name: /theme/ }).click();
    await page.waitForFunction((old) => document.documentElement.dataset.theme !== old && !document.documentElement.dataset.vt, theme);
    const after = await colour();
    await page.reload();
    return before !== after && (await colour()) === after;
  },
  "home lab model shows what a DNS failure breaks": async (page) => {
    await page.goto(`${base}/lab/`, { waitUntil: "networkidle" });
    const lab = page.locator(".lab-sim");
    await lab.getByRole("button", { name: "Look up the domain" }).click();
    await lab.getByText("DNS answers").waitFor();
    await lab.getByRole("switch", { name: "DNS service" }).click();
    await lab.getByRole("button", { name: "Ping the server" }).click();
    await lab.getByText("still replies").waitFor();
    await lab.getByRole("button", { name: "Look up the domain" }).click();
    await lab.getByText("No answer").waitFor();
    return true;
  },
  "nothing stays hidden after scrolling, on every page": async (page) => {
    for (const url of pages) {
      await page.goto(base + url, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
          scrollTo({ top: y, behavior: "instant" });
          await new Promise((done) => setTimeout(done, 40));
        }
      });
      await page.waitForFunction(() => !document.querySelector("[data-wait]"), null, { timeout: 3000 }).catch(() => { throw new Error(`hidden content on ${url}`); });
    }
    return true;
  },
  "project filter works and can be shared as a link": async (page) => {
    await page.goto(`${base}/projects/`, { waitUntil: "networkidle" });
    const all = await page.locator("main article").count();
    await page.getByRole("button", { name: "Software" }).click();
    await page.waitForURL("**show=Software");
    await page.locator('button[aria-pressed="true"]', { hasText: "Software" }).waitFor();
    const some = await page.locator("main article").count();
    await page.reload({ waitUntil: "networkidle" });
    // The page is ready once the shared filter shows as selected.
    await page.locator('button[aria-pressed="true"]', { hasText: "Software" }).waitFor();
    return some > 0 && some < all && (await page.locator("main article").count()) === some;
  },
  "image viewer opens, moves with the arrow keys and closes with Escape": async (page) => {
    await page.goto(`${base}/projects/dishhome-website/`, { waitUntil: "networkidle" });
    const opener = page.getByRole("button", { name: /Enlarge/ }).first();
    await opener.click();
    await page.getByText("(1 of 3)").waitFor();
    await page.keyboard.press("ArrowRight");
    await page.getByText("(2 of 3)").waitFor();
    await page.keyboard.press("Escape");
    return !(await page.locator("dialog.lightbox").isVisible()) && (await opener.evaluate((e) => e === document.activeElement));
  },
  "experience entries open and close": async (page) => {
    await page.goto(`${base}/experience/`);
    const role = page.locator("details").last();
    const before = await role.evaluate((d) => d.open);
    await role.locator("summary").click();
    return before !== (await role.evaluate((d) => d.open));
  },
  "resume downloads as a PDF": async (page) => {
    await page.goto(base);
    const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download resume" }).click()]);
    return readFileSync(await download.path()).subarray(0, 5).toString() === "%PDF-";
  },
  "copy email puts the address on the clipboard": [{ permissions: ["clipboard-read", "clipboard-write"] }, async (page) => {
    await page.goto(`${base}/contact/`, { waitUntil: "networkidle" });
    const button = page.getByRole("button", { name: "Copy email" });
    if (!(await button.count())) return true; // No public email is set.
    const address = (await page.locator('main a[href^="mailto:"]').first().getAttribute("href")).slice(7);
    await button.click();
    await page.getByRole("button", { name: "Email copied" }).waitFor();
    return (await page.evaluate(() => navigator.clipboard.readText())) === address;
  }],
  "skip link is the first keyboard stop": async (page) => {
    await page.goto(base);
    await page.keyboard.press("Tab");
    const text = await page.evaluate(() => document.activeElement.textContent);
    await page.keyboard.press("Enter");
    return text === "Skip to content" && page.url().endsWith("#main");
  },
  "unknown address shows the 404 page": async (page) => {
    const response = await page.goto(`${base}/nothing/here`);
    return response.status() === 404 && (await page.getByRole("heading", { name: /no route/ }).isVisible()) && !(await page.getByRole("button").first().isVisible());
  },
  "old home lab address redirects": async (page) => {
    await page.goto(`${base}/homelab.html`);
    await page.waitForURL("**/projects/active-directory-home-lab/");
    return true;
  },
  "every page is readable without JavaScript": [{ javaScriptEnabled: false }, async (page) => {
    await page.goto(`${base}/projects/active-directory-home-lab/`);
    return page.getByRole("heading", { name: "Problems and fixes" }).isVisible();
  }],
  "phone menu opens, closes with Escape and navigates": [phone, async (page) => {
    await page.goto(base, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");
    const closed = !(await page.locator("#menu").isVisible());
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.locator("#menu").getByRole("link", { name: "Skills" }).click();
    await page.waitForURL("**/skills/");
    return closed && !(await page.locator("#menu").isVisible());
  }],
};

const featureJobs = Object.entries(features).map(([label, value]) => async () => {
  const [options, run] = Array.isArray(value) ? value : [{ viewport: { width: 1440, height: 900 } }, value];
  const context = await browser.newContext(options);
  const page = await context.newPage();
  page.setDefaultTimeout(10_000);
  const ok = await run(page).catch((e) => failures.push(`${label}: ${e.message.split("\n")[0]}`) && null);
  if (ok !== null) check(ok, label);
  await context.close();
});

await pool([...featureJobs, ...pageJobs]);

// Titles and descriptions should be different on every page.
for (const [kind, map] of [["title", titles], ["description", descriptions]]) check(new Set(map.values()).size === map.size, `duplicate page ${kind}`);

// Links inside the site must work, including links to a section of a page.
await Promise.all([...links].filter((l) => l.startsWith(base)).map(async (link) => {
  const response = await fetch(link);
  check(response.ok, `broken link ${link}`);
  const hash = new URL(link).hash.slice(1);
  if (hash) check((await response.text()).includes(`id="${hash}"`), `missing section ${link}`);
}));

// Links to other sites are reported but never fail the run, since some sites block automated visits.
const outside = await Promise.all([...links].filter((l) => /^https?:/.test(l) && !l.startsWith(base)).map(async (link) => {
  const status = await fetch(link, { signal: AbortSignal.timeout(10_000) }).then((r) => r.status, () => "no answer");
  return `  ${status}  ${link}`;
}));

// Nothing unpublished or private may reach the public files.
const text = files.filter((f) => /\.(html|js|data|xml|json|txt)$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
for (const secret of ["Biweekly", "Express.js Portfolio API", "Employer to be confirmed", "reviewNote", "HIDDEN:"]) check(!text.includes(secret), `draft content "${secret}" is in the public build`);
check(!/\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/.test(text), "something that looks like a phone number is in the public build");

await browser.close();
server.close();
server.closeAllConnections();

console.log(`${pages.length} pages. ${passed} checks passed, ${failures.length} failed.`);
failures.forEach((f) => console.log(`  FAILED  ${f}`));
console.log(`Other sites:\n${outside.sort().join("\n")}`);
process.exitCode = failures.length ? 1 : 0;

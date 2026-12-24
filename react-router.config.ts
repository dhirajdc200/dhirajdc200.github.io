import { copyFile, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Config } from "@react-router/dev/config";
import { site } from "./src/content/site";
import { publicPaths } from "./src/utils/publicPaths";

/** The site is built to plain HTML files, one per page. No server is needed. */
export default {
  appDirectory: "src",
  ssr: false,
  routeDiscovery: { mode: "initial" },
  prerender: { paths: () => [...publicPaths(), "/404/"], concurrency: 4 },

  async buildEnd({ reactRouterConfig }) {
    const out = path.join(reactRouterConfig.buildDirectory, "client");

    const urls = publicPaths().map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join("\n");
    await writeFile(
      path.join(out, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    );
    await writeFile(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

    // Static hosts serve 404.html for unknown addresses. It carries no app
    // script, because the app would not recognise the address it is shown at.
    const html = await readFile(path.join(out, "404/index.html"), "utf8");
    await writeFile(
      path.join(out, "404.html"),
      html
        .replace(/<link rel="modulepreload"[^>]*>/g, "")
        .replace(/<script(?![^>]*data-keep)[^>]*>[\s\S]*?<\/script>/g, "")
        .replace("<html ", '<html data-static="" '),
    );

    // Tells GitHub Pages to serve the files exactly as they are.
    await writeFile(path.join(out, ".nojekyll"), "");
    await copyFile(path.join(out, "404.html"), path.join(out, "404/index.html"));
    // Only needed by sites that render pages in the browser.
    await rm(path.join(out, "__spa-fallback.html"), { force: true });
  },
} satisfies Config;

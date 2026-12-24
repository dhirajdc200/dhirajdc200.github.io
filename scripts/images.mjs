/**
 * Makes web-ready images from the originals. Run with `npm run images`
 * after adding or replacing a file in assets-original.
 *
 *   assets-original/headshot.jpg     -> public/images/portrait-320.*
 *   assets-original/<anything else>  -> public/images/projects/<name>-<width>.*
 *
 * It also draws the app icons, and a social sharing card for each project.
 */
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const src = "assets-original";
const out = "public/images";
await Promise.all([`${out}/projects`, `${out}/social`, "public/icons"].map((d) => mkdir(d, { recursive: true })));

// Photograph
const portrait = sharp(`${src}/headshot.jpg`).resize(320, 320, { fit: "cover", position: "top" });
await Promise.all([
  portrait.clone().avif({ quality: 70 }).toFile(`${out}/portrait-320.avif`),
  portrait.clone().webp({ quality: 86 }).toFile(`${out}/portrait-320.webp`),
  portrait.clone().jpeg({ quality: 88 }).toFile(`${out}/portrait-320.jpg`),
]);

// Screenshots, in the sizes src/components/ContentImage.tsx asks for
const files = (await readdir(src)).filter((f) => /\.(png|jpe?g|webp|tiff?)$/i.test(f) && !f.startsWith("headshot"));
await Promise.all(
  files.map(async (file) => {
    const { name } = path.parse(file);
    const input = sharp(path.join(src, file)).rotate();
    const { width, height } = await sharp(await input.clone().toBuffer()).metadata();
    const max = Math.min(width, 1440);
    const widths = [...[480, 960, 1440].filter((w) => w < max), max];
    for (const w of widths) {
      const resized = input.clone().resize(w);
      await resized.clone().avif({ quality: 58 }).toFile(`${out}/projects/${name}-${w}.avif`);
      await resized.clone().webp({ quality: 80 }).toFile(`${out}/projects/${name}-${w}.webp`);
    }
    console.log(`${name}: use width: ${width}, height: ${height} in the content file`);
  }),
);

// Icons
const icon = await readFile("public/favicon.svg");
const png = (size) => sharp(icon, { density: 400 }).resize(size, size).png().toBuffer();
const [i32, i180, i192, i512] = await Promise.all([32, 180, 192, 512].map(png));
await Promise.all([
  writeFile("public/icons/apple-touch-icon.png", i180),
  writeFile("public/icons/icon-192.png", i192),
  writeFile("public/icons/icon-512.png", i512),
  writeFile("public/favicon.ico", ico(i32, 32)),
]);

// Social cards (1200 x 630)
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const wrap = (text, max) =>
  text.split(" ").reduce((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && (last + " " + word).length <= max) lines[lines.length - 1] += " " + word;
    else lines.push(word);
    return lines;
  }, []);

async function card(file, title, line) {
  const rows = wrap(title, 16);
  const size = rows.length > 2 ? 76 : 92;
  const top = 330 - (rows.length * size) / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="Cormorant, Georgia, serif">
    <rect width="1200" height="630" fill="#f4f5f7"/>
    <path d="M900 0 H1200 V300 A300 300 0 0 1 900 0" fill="#1a56cc"/>
    ${rows.map((r, i) => `<text x="80" y="${top + i * size}" font-size="${size}" letter-spacing="-3" fill="#080d16">${esc(r)}</text>`).join("")}
    ${wrap(line, 40).map((r, i) => `<text x="82" y="${top + rows.length * size + i * 40}" font-size="30" font-style="italic" fill="#1a56cc">${esc(r)}</text>`).join("")}
  </svg>`;
  const photo = await sharp(`${src}/headshot.jpg`)
    .resize(320, 400, { fit: "cover" })
    .composite([{ input: Buffer.from('<svg width="320" height="400"><path d="M0 400 V160 A160 160 0 0 1 320 160 V400 Z"/></svg>'), blend: "dest-in" }])
    .png()
    .toBuffer();
  await sharp(Buffer.from(svg)).composite([{ input: photo, left: 790, top: 230 }]).png({ palette: true, quality: 90 }).toFile(`${out}/social/${file}.png`);
}

await card("default", "Dhiraj DC", "IT Support & Technology Professional");
const projectDir = "src/content/projects";
await Promise.all(
  (await readdir(projectDir))
    .filter((f) => f.endsWith(".ts") && f !== "index.ts" && !f.startsWith("_"))
    .map(async (f) => {
      const text = await readFile(path.join(projectDir, f), "utf8");
      const field = (key) => text.match(new RegExp(`^  ${key}: "(.*)",$`, "m"))?.[1];
      if (/^  published: true/m.test(text)) await card(field("slug"), field("title"), `Dhiraj DC, ${field("type")}`);
    }),
);
console.log("Images, icons and social cards are ready.");

/** Wraps one PNG in the .ico container older browsers look for. */
function ico(data, size) {
  const head = Buffer.alloc(22);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(1, 4);
  head.writeUInt8(size, 6);
  head.writeUInt8(size, 7);
  head.writeUInt16LE(1, 10);
  head.writeUInt16LE(32, 12);
  head.writeUInt32LE(data.length, 14);
  head.writeUInt32LE(22, 18);
  return Buffer.concat([head, data]);
}

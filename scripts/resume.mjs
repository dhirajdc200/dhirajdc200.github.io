/** Prints the resume page to public/resume. Run `npm run build` before and after. */
import { copyFile, mkdir } from "node:fs/promises";
import { openBrowser } from "./browser.mjs";
import { startPreview } from "./preview.mjs";

const file = "resume/Dhiraj-DC-Resume.pdf";
const server = await startPreview(4180);
const browser = await openBrowser();
const page = await browser.newPage();
await page.goto("http://127.0.0.1:4180/resume/", { waitUntil: "networkidle" });
await mkdir("public/resume", { recursive: true });
await mkdir("build/client/resume", { recursive: true });
await page.pdf({ path: `public/${file}`, preferCSSPageSize: true, tagged: true });
await copyFile(`public/${file}`, `build/client/${file}`);
await browser.close();
server.close();
server.closeAllConnections();
console.log(`Saved public/${file}`);

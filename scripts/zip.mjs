/** Packs the complete editable source into release/portfolio-source.zip, using the tar command built into Windows and macOS. */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, statSync } from "node:fs";

const skip = new Set(["node_modules", "build", ".react-router", "_archive", "release", "test-results", ".git", ".claude"]);
const items = readdirSync(".").filter((f) => !skip.has(f) && !/^\.env(?!\.example)/.test(f));
const file = "release/portfolio-source.zip";
const tar = process.platform === "win32" ? "C:/Windows/System32/tar.exe" : "tar";
mkdirSync("release", { recursive: true });
rmSync(file, { force: true });
execFileSync(tar, ["-a", "-c", "-f", file, ...items], { stdio: "inherit" });
console.log(`Saved ${file} (${(statSync(file).size / 1048576).toFixed(1)} MB)`);

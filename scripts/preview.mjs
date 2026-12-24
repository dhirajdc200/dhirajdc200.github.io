/**
 * Serves build/client the way GitHub Pages does: folders with index.html,
 * a redirect to the trailing slash, compression, and 404.html for anything else.
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createGzip } from "node:zlib";

const root = path.resolve("build/client");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".pdf": "application/pdf",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".ico": "image/x-icon", ".woff2": "font/woff2",
};

export function startPreview(port = 4173) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    let file = path.join(root, path.normalize(decodeURIComponent(url.pathname)));
    let status = 200;
    if (file.startsWith(root) && existsSync(file) && statSync(file).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        res.writeHead(301, { Location: `${url.pathname}/${url.search}` }).end();
        return;
      }
      file = path.join(file, "index.html");
    }
    if (!file.startsWith(root) || !existsSync(file)) {
      file = path.join(root, "404.html");
      status = 404;
    }
    const type = types[path.extname(file)] ?? "application/octet-stream";
    const zip = /text|javascript|json|xml|svg/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "");
    res.writeHead(status, {
      "Content-Type": type,
      "Cache-Control": url.pathname.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "max-age=600",
      ...(zip && { "Content-Encoding": "gzip" }),
    });
    const stream = createReadStream(file);
    (zip ? stream.pipe(createGzip()) : stream).pipe(res);
  });
  return new Promise((resolve, reject) => server.on("error", reject).listen(port, "127.0.0.1", () => resolve(server)));
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!existsSync(root)) {
    console.error("Run `npm run build` first.");
    process.exit(1);
  }
  await startPreview();
  console.log("Preview of the built site: http://localhost:4173  (Ctrl+C to stop)");
}

import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

const root = join(process.cwd(), "dist");
const port = Number(process.env.PORT || 4176);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

function resolve(pathname) {
  const relative = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, "");
  const candidate = join(root, relative);
  if (!candidate.startsWith(root + sep) && candidate !== root) return null;
  if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  if (pathname.startsWith("/tl/")) {
    const fallback = join(root, "tl", "index.html");
    return existsSync(fallback) ? fallback : null;
  }
  const fallback = join(root, "index.html");
  return existsSync(fallback) ? fallback : null;
}

createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname;
  if (pathname === "/tl") {
    response.writeHead(308, { Location: "/tl/" });
    response.end();
    return;
  }
  const file = resolve(pathname);
  if (!file) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
  response.setHeader("Cache-Control", file.endsWith(".html") || file.endsWith("sw.js") ? "no-cache" : "public, max-age=3600");
  response.setHeader("Service-Worker-Allowed", "/");
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`English: http://127.0.0.1:${port}/`);
  console.log(`Taglish: http://127.0.0.1:${port}/tl/`);
});

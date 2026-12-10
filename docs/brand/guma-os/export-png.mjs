// Renders the GUMA OS logo SVGs to transparent PNGs with headless Chrome.
// Usage: node export-png.mjs <brandDir> <tmpDir>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const [brandDir, tmpDir] = process.argv.slice(2);
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const outDir = path.join(brandDir, "png");
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

const jobs = [];
for (const c of ["connected", "power", "orbit"]) {
  for (const s of [1024, 512, 192, 32]) jobs.push([`guma-os-${c}-mark.svg`, s, `guma-os-${c}-mark-${s}.png`]);
  for (const w of [2400, 1200]) {
    jobs.push([`guma-os-${c}-logo.svg`, w, `guma-os-${c}-logo-${w}w.png`]);
    jobs.push([`guma-os-${c}-logo-dark.svg`, w, `guma-os-${c}-logo-on-dark-${w}w.png`]);
  }
}
for (const w of [2400, 1200]) {
  jobs.push(["guma-os-wordmark.svg", w, `guma-os-wordmark-${w}w.png`]);
  jobs.push(["guma-os-wordmark-dark.svg", w, `guma-os-wordmark-on-dark-${w}w.png`]);
}

for (const [svg, width, png] of jobs) {
  const src = fs.readFileSync(path.join(brandDir, svg), "utf8");
  const [, , vw, vh] = src.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const height = Math.round((width * vh) / vw);
  const html = path.join(tmpDir, "wrap.html");
  fs.writeFileSync(html, `<!DOCTYPE html><html><head><style>html,body{margin:0;background:transparent;overflow:hidden}img{display:block;width:${width}px;height:${height}px}</style></head><body><img src="${pathToFileURL(path.join(brandDir, svg)).href}"></body></html>`);
  const out = path.join(outDir, png);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--default-background-color=00000000", `--window-size=${width},${height}`, `--screenshot=${out}`, pathToFileURL(html).href], { stdio: "ignore" });
  console.log(`${png}  ${width}x${height}`);
}

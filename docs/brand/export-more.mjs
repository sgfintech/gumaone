// Exports transparent PNGs: floating 3D app icons and the GumaPay logo set. Usage: node export-more.mjs <repoRoot> <tmpDir>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const [root, tmp] = process.argv.slice(2);
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
fs.mkdirSync(tmp, { recursive: true });
const shot = (html, w, h, out) => {
  const f = path.join(tmp, "wrap.html");
  fs.writeFileSync(f, html);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--default-background-color=00000000", `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(f).href], { stdio: "ignore" });
  console.log(path.basename(out), `${w}x${h}`);
};
const page = (body, css = "") => `<!DOCTYPE html><html><head><style>html,body{margin:0;background:transparent;overflow:hidden}${css}</style></head><body>${body}</body></html>`;
const url = (p) => pathToFileURL(path.join(root, p)).href;

/* Floating 3D app icons: the same look as the hero wheel, scaled up. */
const ICONS = { gumakart: "docs/brand/app-icons-source/icon-gumakart-1024.png", gumapay: "public/logos/icon-gumapay.svg", printair: "docs/brand/app-icons-source/icon-printair-1024.png", bayango: "docs/brand/app-icons-source/icon-bayango-1024.png", kuyaeddie: "docs/brand/app-icons-source/icon-kuyaeddie-1024.png", gumaads: "public/logos/icon-gumaads.svg", gumapulse: "public/logos/icon-gumapulse.svg", gumaweb: "docs/brand/app-icons-source/icon-gumaweb-1024.png", veyron: "docs/brand/app-icons-source/icon-veyron-1024.png" };
for (const size of [512, 256]) {
  const k = size / 68; // the wheel draws icons at 68 px
  const filter = [`drop-shadow(0 ${k}px 0 rgba(15,47,81,0.28))`, `drop-shadow(0 ${k}px 0 rgba(15,47,81,0.22))`, `drop-shadow(0 ${k}px 0 rgba(15,47,81,0.16))`, `drop-shadow(0 ${9 * k}px ${10 * k}px rgba(15,47,81,0.28))`].join(" ");
  const W = Math.round(size * 1.5), H = Math.round(size * 1.7); // room for the soft shadow to fade to zero
  for (const [key, file] of Object.entries(ICONS)) {
    const body = `<div style="width:${W}px;height:${H}px;display:flex;flex-direction:column;align-items:center;justify-content:center">
      <img src="${url(file)}" style="width:${size}px;height:${size}px;object-fit:contain;filter:${filter}">
      <div style="margin-top:${Math.round(size * 0.04)}px;width:${Math.round(size * 0.6)}px;height:${Math.round(size * 0.09)}px;border-radius:50%;background:rgba(15,47,81,0.22);filter:blur(${Math.round(size * 0.045)}px)"></div></div>`;
    shot(page(body), W, H, path.join(root, "docs/brand/app-icons-3d", `${key}-3d-${size}.png`));
  }
}

/* GumaPay: icon, full logo and wordmark. */
const svgPng = (svgRel, width, outName) => {
  const src = fs.readFileSync(path.join(root, svgRel), "utf8");
  const [, , vw, vh] = src.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const height = Math.round((width * vh) / vw);
  shot(page(`<img src="${url(svgRel)}" style="display:block;width:${width}px;height:${height}px">`), width, height, path.join(root, "docs/brand/gumapay/png", outName));
};
for (const s of [1024, 512, 192, 32]) svgPng("docs/brand/gumapay/gumapay-icon.svg", s, `gumapay-icon-${s}.png`);
for (const w of [2400, 1200]) svgPng("docs/brand/gumapay/gumapay-logo.svg", w, `gumapay-logo-${w}w.png`);
for (const w of [2400, 1200]) svgPng("docs/brand/gumapay/gumapay-wordmark.svg", w, `gumapay-wordmark-${w}w.png`);

// Generates GUMA OS logo concepts. Usage: node gumaos-logo-gen.mjs <repoRoot>
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
const out = path.join(root, "docs", "brand", "guma-os");
fs.mkdirSync(out, { recursive: true });
const font = fs.readFileSync(path.join(root, "public", "fonts", "league-spartan-latin-700-normal.woff2")).toString("base64");
const fontFace = `@font-face{font-family:'GumaSpartan';font-weight:700;src:url(data:font/woff2;base64,${font}) format('woff2');}`;

// Brand colours (tailwind.config.js)
const C = { navy: "#0F2F51", teal: "#016F65", tealLight: "#2BC2AE", green: "#6EAE1E", greenLight: "#8DC63F", blue: "#2BA8E0", white: "#FFFFFF" };

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (a) => "#" + a.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
const mix = (a, b, t) => toHex(hex(a).map((v, i) => v + (hex(b)[i] - v) * t));
// colour ramp blue -> teal -> green across n steps
const ramp = (n, start, mid, end) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    return t < 0.5 ? mix(start, mid, t * 2) : mix(mid, end, (t - 0.5) * 2);
  });
const f = (v) => +v.toFixed(2);
const pt = (cx, cy, r, deg) => [f(cx + r * Math.cos((deg * Math.PI) / 180)), f(cy + r * Math.sin((deg * Math.PI) / 180))];

/* ---------- Concept A: Connected G (3x3 grid, one path through all nine) ---------- */
function connected(dark) {
  // One rounded route through a 3x3 grid, drawn like a transit map: it starts top right,
  // runs round the outside as a G and ends in the core. The eight outer stops are the apps.
  const id = dark ? "cgD" : "cgL";
  const route = "M100 28 H44 Q28 28 28 44 V84 Q28 100 44 100 H84 Q100 100 100 84 V64 H64";
  const stops = [[100, 28], [64, 28], [28, 28], [28, 64], [28, 100], [64, 100], [100, 100], [100, 64]];
  // Stops and the core's centre are true cut-outs (a mask), so the mark works on any background.
  // Corner stops sit on the rounded bends, so they are nudged onto the curve.
  const onCurve = { "28,28": [32, 32], "28,100": [32, 96], "100,100": [96, 96] };
  let holes = "";
  for (const [x, y] of stops) {
    const [cx, cy] = onCurve[`${x},${y}`] || [x, y];
    holes += `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#000"/>`;
  }
  holes += `<circle cx="64" cy="64" r="6" fill="#000"/>`;
  let s = `<defs><linearGradient id="${id}" x1="100" y1="22" x2="40" y2="106" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blue}"/><stop offset="0.5" stop-color="${dark ? C.tealLight : C.teal}"/><stop offset="1" stop-color="${dark ? C.greenLight : C.green}"/></linearGradient>`;
  s += `<mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="#fff"/>${holes}</mask></defs>`;
  s += `<g mask="url(#${id}m)"><path d="${route}" fill="none" stroke="url(#${id})" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<circle cx="64" cy="64" r="15" fill="${dark ? C.greenLight : C.green}"/></g>`;
  return s;
}

/* ---------- Concept B: Power G (a G that is also a power button) ---------- */
function power(dark) {
  const [x1, y1] = pt(64, 64, 40, 40);
  const [x2, y2] = pt(64, 64, 40, -40);
  const id = dark ? "pwD" : "pwL";
  return `<defs><linearGradient id="${id}" x1="20" y1="20" x2="108" y2="108" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.blue}"/><stop offset="0.55" stop-color="${dark ? C.tealLight : C.teal}"/><stop offset="1" stop-color="${dark ? C.greenLight : C.green}"/></linearGradient></defs>
  <path d="M${x1} ${y1} A40 40 0 1 1 ${x2} ${y2}" fill="none" stroke="url(#${id})" stroke-width="17" stroke-linecap="round"/>
  <path d="M64 64 H112" stroke="${dark ? C.white : C.navy}" stroke-width="17" stroke-linecap="round"/>`;
}

/* ---------- Concept C: Orbit G (eight app segments round a core) ---------- */
function orbit(dark) {
  const n = 8, gap = 7, startDeg = -50, span = 320;
  const seg = (span - gap * (n - 1)) / n;
  const cols = ramp(n, C.blue, dark ? C.tealLight : C.teal, dark ? C.greenLight : C.green);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a0 = startDeg - i * (seg + gap), a1 = a0 - seg;
    const [ax, ay] = pt(64, 64, 42, a0), [bx, by] = pt(64, 64, 42, a1);
    s += `<path d="M${ax} ${ay} A42 42 0 0 0 ${bx} ${by}" fill="none" stroke="${cols[i]}" stroke-width="15"/>`;
  }
  s += `<path d="M106 64 H82" stroke="${dark ? C.white : C.navy}" stroke-width="15" stroke-linecap="round"/>`;
  s += `<circle cx="64" cy="64" r="9" fill="${dark ? C.greenLight : C.green}"/>`;
  return s;
}

const CONCEPTS = { connected, power, orbit };

const markSvg = (fn, dark = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="GUMA OS mark">${fn(dark)}</svg>\n`;

/* ---------- Custom GUMA OS lettering ----------
   Drawn as shapes (no font needed), after the reference: geometric, heavy, flat terminals,
   with the M's second stroke cut short so the A (a crossbar-less Λ) carries the peak.
   Cap height 96, stroke 21. Width about 582. */
const W = 21, H = 10.5; // stroke width, half stroke
function wordmark(gumaColor, osColor, accent) {
  // v2, after the second reference: geometric heavy letters, a full M, and an A drawn
  // without a crossbar that holds a small downward triangle (a "play"/pointer accent).
  const st = (c) => `fill="none" stroke="${c}" stroke-width="${W}" stroke-linecap="butt" stroke-linejoin="miter"`;
  const g = `<path d="M77.55 24.91 A37.5 37.5 0 1 0 85.5 48 L50 48" ${st(gumaColor)}/>`;
  const u = `<path d="M124.5 0 V57 A28.5 28.5 0 0 0 181.5 57 V0" ${st(gumaColor)}/>`;
  const m = `<polygon points="204,96 204,0 224,0 250,30 276,0 296,0 296,96 275,96 275,33.2 250,62 225,33.2 225,96" fill="${gumaColor}"/>`;
  const a = `<polygon points="304,96 356,0 408,96 384.1,96 356,44.2 327.9,96" fill="${gumaColor}"/>`;
  const tri = `<polygon points="343.5,70 368.5,70 356,93" fill="${accent}"/>`;
  const o = `<circle cx="490" cy="48" r="37.5" ${st(osColor)}/>`;
  const s = `<path d="M607.42 19.88 A23 18.75 0 1 0 587.5 48 A23 18.75 0 1 1 567.58 76.13" ${st(osColor)}/>`;
  return g + u + m + a + tri + o + s;
}

const REF = { gold: "#D9A12B", ink: "#120707", beige: "#C9C2A8" };
const wordmarkSvg = (dark = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 633 108" role="img" aria-label="GUMA OS">${wordmark(dark ? C.white : C.navy, dark ? C.tealLight : C.teal, dark ? C.greenLight : C.green)}</svg>\n`;
const wordmarkRefSvg = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -24 681 144" role="img" aria-label="GUMA OS"><rect x="-30" y="-24" width="681" height="144" fill="${REF.ink}"/>${wordmark(REF.gold, REF.gold, REF.beige)}</svg>\n`;

const lockupSvg = (fn, dark = false) => {
  const word = dark ? C.white : C.navy, os = dark ? C.tealLight : C.teal, sub = dark ? "#B5CBDD" : "#5B6B7F";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 140" role="img" aria-label="GUMA OS by Guma One">
  <style>${fontFace}</style>
  <g transform="translate(6 6)">${fn(dark)}</g>
  <g transform="translate(152 38) scale(0.49)">${wordmark(word, os, dark ? C.greenLight : C.green)}</g>
  <text x="153" y="116" font-family="GumaSpartan, 'League Spartan', Arial, sans-serif" font-weight="700" font-size="15" letter-spacing="4.5" fill="${sub}">BY GUMA ONE</text>
</svg>\n`;
};

for (const [name, fn] of Object.entries(CONCEPTS)) {
  fs.writeFileSync(path.join(out, `guma-os-${name}-mark.svg`), markSvg(fn));
  fs.writeFileSync(path.join(out, `guma-os-${name}-mark-dark.svg`), markSvg(fn, true));
  fs.writeFileSync(path.join(out, `guma-os-${name}-logo.svg`), lockupSvg(fn));
  fs.writeFileSync(path.join(out, `guma-os-${name}-logo-dark.svg`), lockupSvg(fn, true));
}
fs.writeFileSync(path.join(out, 'guma-os-wordmark.svg'), wordmarkSvg());
fs.writeFileSync(path.join(out, 'guma-os-wordmark-dark.svg'), wordmarkSvg(true));
fs.writeFileSync(path.join(out, 'guma-os-wordmark-reference-gold.svg'), wordmarkRefSvg());

/* ---------- Comparison sheet (self-contained: images inlined) ---------- */
const inline = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
const INFO = {
  connected: ["A. Connected G (recommended)", "One route, eight stops, one core. Drawn like a transit map, a single line runs round the business as a G, stops at each of the eight apps and ends in the core: everything connected, nothing entered twice. It is the GUMA OS pitch in one mark, and it holds up at favicon size."],
  power: ["B. Power G", "A G that is also a power button, the universal sign for an operating system. Reads as \"switch on your business\". The simplest of the three and very ownable, but it says less about the eight apps."],
  orbit: ["C. Orbit G", "Eight segments, one per app, circling a core. Clear ecosystem story, but segmented rings can read as a loading spinner."],
};
let cards = "";
for (const [name, fn] of Object.entries(CONCEPTS)) {
  const [title, why] = INFO[name];
  cards += `<section>
  <h2>${title}</h2><p class="why">${why}</p>
  <div class="row">
    <div class="card light wide"><img src="${inline(lockupSvg(fn))}" alt="${title} logo"></div>
    <div class="card dark wide"><img src="${inline(lockupSvg(fn, true))}" alt="${title} logo on dark"></div>
  </div>
  <div class="row icons">
    <div class="card light"><img class="big" src="${inline(markSvg(fn))}" alt=""></div>
    <div class="card light sizes">
      <span class="app"><img src="${inline(markSvg(fn))}" alt=""></span>
      <span class="app navy"><img src="${inline(markSvg(fn, true))}" alt=""></span>
      <img class="s32" src="${inline(markSvg(fn))}" alt=""><img class="s16" src="${inline(markSvg(fn))}" alt="">
    </div>
  </div>
</section>`;
}
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>GUMA OS logo concepts</title>
<style>${fontFace}
body{margin:0;background:#F2F5F8;color:${C.navy};font-family:'Segoe UI',Arial,sans-serif}
main{max-width:1040px;margin:0 auto;padding:36px 24px 64px}
h1{font-family:GumaSpartan,Arial,sans-serif;font-size:30px;margin:0 0 6px}
.lead{margin:0 0 30px;color:#5B6B7F;max-width:70ch}
section{margin-bottom:44px}
h2{font-family:GumaSpartan,Arial,sans-serif;font-size:20px;margin:0 0 4px}
.why{margin:0 0 14px;color:#3F4E60;max-width:75ch;line-height:1.5}
.row{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;margin-bottom:14px}
.card{border-radius:18px;display:flex;align-items:center;justify-content:center;padding:26px;min-height:150px}
.light{background:#fff}.dark{background:${C.navy}}
.wide img{width:100%;max-width:420px}
.big{width:150px}
.sizes{gap:22px;flex-wrap:wrap}
.app{width:96px;height:96px;border-radius:22px;background:#fff;box-shadow:0 6px 20px rgba(15,47,81,.18);display:flex;align-items:center;justify-content:center}
.app.navy{background:${C.navy}}
.app img{width:70px}.s32{width:32px}.s16{width:16px}
</style></head><body><main>
<h1>GUMA OS logo concepts</h1>
<p class="lead">Three directions in the Guma One palette (navy, teal, green, sky blue), all set with the custom GUMA OS lettering; the small \"by Guma One\" line uses League Spartan. Each mark is shown as the full logo on light and dark, alone, as an app icon, and at favicon sizes (32 px and 16 px).</p>
<section><h2>The wordmark</h2><p class="why">Custom lettering redrawn from the reference: geometric and heavy, with a full M and an A drawn without a crossbar that holds a small downward triangle. Shown first in the reference colours to check the redraw, then in the GUMA OS palette. It is built from shapes, not a font, so it looks the same everywhere.</p><div class="row"><div class="card wide" style="background:#120707"><img src="${inline(wordmarkRefSvg())}" alt="GUMA OS wordmark in the reference colours"></div></div><div class="row"><div class="card light wide"><img src="${inline(wordmarkSvg())}" alt="GUMA OS wordmark"></div><div class="card dark wide"><img src="${inline(wordmarkSvg(true))}" alt="GUMA OS wordmark on dark"></div></div></section>
${cards}
</main></body></html>`;
fs.writeFileSync(path.join(out, "preview.html"), html);
console.log("written to", out, fs.readdirSync(out).join(", "));

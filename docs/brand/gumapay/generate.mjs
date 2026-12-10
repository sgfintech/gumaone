// GumaPay logo: icon + banknote-textured wordmark. Usage: node gumapay-gen.mjs <repoRoot>
// The "money feel" is generated security printing (guilloche waves and rosettes), not
// copies of real banknote art or portraits.
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2];
const out = path.join(root, "docs", "brand", "gumapay");
fs.mkdirSync(out, { recursive: true });
const font = fs.readFileSync(path.join(root, "public", "fonts", "league-spartan-latin-700-normal.woff2")).toString("base64");
const fontFace = `@font-face{font-family:'GumaSpartan';font-weight:700;src:url(data:font/woff2;base64,${font}) format('woff2');}`;
const f = (v) => +v.toFixed(2);

/* ---------- security-print generators ---------- */
// Guilloche: bands of interleaved sine waves.
function guilloche(x0, x1, y0, y1, { lines = 26, amp = 7, period = 46, color = "#fff", opacity = 0.32, width = 0.9, seed = 0 }) {
  let d = "";
  for (let i = 0; i < lines; i++) {
    const base = y0 + ((y1 - y0) * i) / (lines - 1);
    const ph = seed + i * 0.55;
    let p = `M${x0} ${f(base + amp * Math.sin(ph))}`;
    for (let x = x0 + 4; x <= x1; x += 4) {
      const y = base + amp * Math.sin((x / period) * Math.PI * 2 + ph) + amp * 0.35 * Math.sin((x / (period * 0.37)) * Math.PI * 2 - ph);
      p += ` L${x} ${f(y)}`;
    }
    d += p + " ";
  }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"/>`;
}
// Rosette: a hypotrochoid (spirograph) curve, the classic banknote ornament.
function rosette(cx, cy, R, r, dd, { turns = 40, color = "#fff", opacity = 0.5, width = 0.8 }) {
  let p = "";
  const steps = turns * 60;
  for (let s = 0; s <= steps; s++) {
    const t = (s / steps) * Math.PI * 2 * turns / 4;
    const x = cx + (R - r) * Math.cos(t) + dd * Math.cos(((R - r) / r) * t);
    const y = cy + (R - r) * Math.sin(t) - dd * Math.sin(((R - r) / r) * t);
    p += `${s ? "L" : "M"}${f(x)} ${f(y)} `;
  }
  return `<path d="${p}" fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"/>`;
}
// Sunburst: a radiant star of rays (a generic ornament, not the flag's sun).
function sunburst(cx, cy, rIn, rOut, rays, color, opacity) {
  let d = "";
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2, w = Math.PI / rays * 0.45;
    d += `M${f(cx + rIn * Math.cos(a - w))} ${f(cy + rIn * Math.sin(a - w))} L${f(cx + rOut * Math.cos(a))} ${f(cy + rOut * Math.sin(a))} L${f(cx + rIn * Math.cos(a + w))} ${f(cy + rIn * Math.sin(a + w))} Z `;
  }
  return `<path d="${d}" fill="${color}" fill-opacity="${opacity}"/><circle cx="${cx}" cy="${cy}" r="${rIn * 1.05}" fill="${color}" fill-opacity="${opacity}"/>`;
}

/* ---------- icon: a G with the peso's two bars ----------
   The peso sign is a P with two bars across its stem. Here the bars cross the left
   stroke of the G and run out to the left like speed lines: Philippine money, moving fast. */
function icon(id = "gp") {
  const cx = 70, cy = 64, r = 38, sw = 21;
  const a0 = (-42 * Math.PI) / 180;
  const sx = f(cx + r * Math.cos(a0)), sy = f(cy + r * Math.sin(a0));
  const bars = [[6, 49, 50, 10], [14, 67, 42, 10]]; // x, y, width, height
  const knock = bars.map(([x, y, w, h]) => `<rect x="${x - 4}" y="${y - 4}" width="${w + 8}" height="${h + 8}" rx="${(h + 8) / 2}" fill="#000"/>`).join("");
  return `<defs>
    <linearGradient id="${id}o" x1="30" y1="20" x2="110" y2="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFB020"/><stop offset="0.55" stop-color="#FF7A1A"/><stop offset="1" stop-color="#E8441E"/></linearGradient>
    <linearGradient id="${id}n" x1="0" y1="0" x2="128" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2A56C6"/><stop offset="1" stop-color="#10276E"/></linearGradient>
    <mask id="${id}k" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="#fff"/>${knock}</mask>
  </defs>
  <g mask="url(#${id}k)"><path d="M${sx} ${sy} A${r} ${r} 0 1 0 ${cx + r} ${cy} L${cx + 2} ${cy}" fill="none" stroke="url(#${id}o)" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${bars.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="url(#${id}n)"/>`).join("")}`;
}

/* ---------- wordmark: italic heavy letters filled with banknote printing ---------- */
const TEXT = { size: 150, y: 150 };
function wordmarkGroup(id = "wm") {
  const txt = (s, x) => `<text x="${x}" y="${TEXT.y}" font-family="GumaSpartan, 'League Spartan', Arial, sans-serif" font-weight="700" font-size="${TEXT.size}" letter-spacing="-3">${s}</text>`;
  // measured advance of "Guma" at this size (League Spartan 700), so "Pay" butts up to it
  const payX = 387; // measured: advance of "Guma" incl. letter-spacing
  const peso = `<rect x="-20" y="20" width="460" height="180" fill="url(#${id}pb)"/>
    ${guilloche(-20, 440, 30, 190, { lines: 30, amp: 6, period: 52, color: "#CFE0FF", opacity: 0.38, seed: 0.3 })}
    ${sunburst(205, 100, 12, 125, 28, "#F6C343", 0.42)}
    ${rosette(205, 100, 58, 14, 34, { color: "#FFE9A8", opacity: 0.5, turns: 56 })}
    ${rosette(70, 118, 46, 11, 26, { color: "#BFD4FF", opacity: 0.35, turns: 44 })}`;
  const dollar = `<rect x="370" y="20" width="300" height="230" fill="url(#${id}db)"/>
    ${guilloche(380, 740, 30, 240, { lines: 34, amp: 5, period: 40, color: "#E3F2D9", opacity: 0.34, seed: 1.7 })}
    ${rosette(560, 105, 58, 14, 34, { color: "#E8F5DF", opacity: 0.45, turns: 56 })}
    ${rosette(680, 170, 40, 9, 22, { color: "#CFE7C1", opacity: 0.35, turns: 40 })}`;
  return `<defs>
    <linearGradient id="${id}pb" x1="0" y1="40" x2="420" y2="180" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1B3F8F"/><stop offset="0.5" stop-color="#2D63C8"/><stop offset="1" stop-color="#1E4AA8"/></linearGradient>
    <linearGradient id="${id}db" x1="400" y1="40" x2="740" y2="220" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2E5E36"/><stop offset="0.5" stop-color="#4E8A4B"/><stop offset="1" stop-color="#2F6337"/></linearGradient>
    <clipPath id="${id}cg">${txt("Guma", 0)}</clipPath>
    <clipPath id="${id}cp">${txt("Pay", payX)}</clipPath>
  </defs>
  <g transform="skewX(-11) translate(30 0)">
    <g clip-path="url(#${id}cg)">${peso}</g>
    <g clip-path="url(#${id}cp)">${dollar}</g>
  </g>`;
}

const svg = (vb, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}"><style>${fontFace}</style>${body}</svg>\n`;
const iconSvg = svg("0 0 128 128", icon(), "GumaPay icon");
const wordmarkSvg = svg("0 30 690 160", wordmarkGroup(), "GumaPay");
const logoSvg = svg("0 0 870 200", `<g transform="translate(8 26) scale(1.15)">${icon("lg")}</g><g transform="translate(170 -6)">${wordmarkGroup("lw")}</g>`, "GumaPay logo");

fs.writeFileSync(path.join(out, "gumapay-icon.svg"), iconSvg);
fs.writeFileSync(path.join(out, "gumapay-wordmark.svg"), wordmarkSvg);
fs.writeFileSync(path.join(out, "gumapay-logo.svg"), logoSvg);
const inline = (s) => `data:image/svg+xml;base64,${Buffer.from(s).toString("base64")}`;
fs.writeFileSync(path.join(out, "preview.html"), `<!DOCTYPE html><html><head><meta charset="utf-8"><title>GumaPay logo</title><style>${fontFace}
body{margin:0;background:#F2F5F8;font-family:'Segoe UI',Arial,sans-serif;color:#0F2F51}main{max-width:1000px;margin:0 auto;padding:30px 24px}
h1{font-family:GumaSpartan,Arial;font-size:28px;margin:0 0 6px}p{color:#3F4E60;max-width:75ch;line-height:1.5}
.card{background:#fff;border-radius:18px;padding:28px;margin:14px 0;display:flex;align-items:center;justify-content:center;gap:26px;flex-wrap:wrap}
.dark{background:#0F2F51}</style></head><body><main>
<h1>GumaPay logo</h1>
<p><b>Wordmark:</b> heavy italic letters printed like money. "Guma" carries peso-note blue with a gold sunburst rosette (the Pinoy feel); "Pay" carries dollar-note green (the reach beyond the Philippines). The textures are generated security printing, not copies of real banknotes or portraits.</p>
<p><b>Icon:</b> a G crossed by the peso sign's two bars, which run out to the left as speed lines: Philippine money, moving fast.</p>
<div class="card"><img src="${inline(logoSvg)}" style="width:100%;max-width:880px"></div>
<div class="card"><img src="${inline(wordmarkSvg)}" style="width:100%;max-width:700px"></div>
<div class="card"><img src="${inline(iconSvg)}" style="width:180px"><img src="${inline(iconSvg)}" style="width:64px"><img src="${inline(iconSvg)}" style="width:32px"><span class="card dark" style="margin:0;padding:18px"><img src="${inline(iconSvg)}" style="width:80px"></span></div>
</main></body></html>`);
console.log("written", fs.readdirSync(out).join(", "));

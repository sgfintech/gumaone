// Cuts icon marks out of source logos with a clean transparent background, using headless Chrome's canvas.
// Usage: node cutout.mjs <srcDir> <outDir> <tmpDir>
// For each job: crop -> remove the flat background reachable from the crop's edges (soft edges, colour
// un-mixed from the background) -> optional circle mask -> trim -> centre in a square -> PNG at 1024 and 512.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const [srcDir, outDir, tmp] = process.argv.slice(2);
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(tmp, { recursive: true });

const JOBS = [
  { key: "gumakart", src: "23.png", crop: [0, 0, 795, 535] },
  { key: "printair", src: "20.jpg", crop: [55, 50, 580, 545] },
  // the white head inside the B is part of the design: protect it from the background fill; JPEG source, so firmer edge cut
  { key: "bayango", src: "21.jpg", crop: [0, 0, 200, 270], protect: [18, 30, 142, 122], t0: 28, t1: 115 },
  // keep the coin and its left swoosh; drop the swoosh tail that runs right, under the lettering
  { key: "kuyaeddie", src: "22.webp", crop: [10, 10, 715, 680], keep: { cx: 412, cy: 318, r: 300, leftR: 345 } },
  { key: "veyron", src: "24.png", crop: [0, 0, 784, 492] },
  { key: "gumaweb", src: "25.webp", crop: [290, 468, 595, 668] },
];

const script = (job, size) => `
const job = ${JSON.stringify(job)}, SIZE = ${size};
const img = new Image();
img.onload = () => {
  const [x0, y0, x1, y1] = job.crop, w = x1 - x0, h = y1 - y0;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(img, x0, y0, w, h, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h), p = d.data;
  // background colour: median of the crop's border pixels that are opaque
  const border = [];
  for (let x = 0; x < w; x++) { border.push((0 * w + x) * 4, ((h - 1) * w + x) * 4); }
  for (let y = 0; y < h; y++) { border.push((y * w) * 4, (y * w + w - 1) * 4); }
  const opaque = border.filter((i) => p[i + 3] > 200);
  if (opaque.length > border.length * 0.5) {
    const med = (k) => opaque.map((i) => p[i + k]).sort((a, b) => a - b)[opaque.length >> 1];
    const bg = [med(0), med(1), med(2)];
    const dist = (i) => Math.max(Math.abs(p[i] - bg[0]), Math.abs(p[i + 1] - bg[1]), Math.abs(p[i + 2] - bg[2]));
    const T0 = job.t0 ?? 10, T1 = job.t1 ?? 70; // fully background below T0, fully foreground above T1
    // flood fill from the border through background-like pixels
    const seen = new Uint8Array(w * h), stack = [];
    const inProtect = (q) => { if (!job.protect) return false; const sx = (q % w) + x0, sy = ((q / w) | 0) + y0, [a, b, c2, d2] = job.protect; return sx >= a && sx <= c2 && sy >= b && sy <= d2; };
    for (const i of border) { const q = i >> 2; if (!seen[q] && dist(i) < T1 && !inProtect(q)) { seen[q] = 1; stack.push(q); } }
    while (stack.length) {
      const q = stack.pop(), x = q % w, y = (q / w) | 0;
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const n = ny * w + nx; if (seen[n]) continue;
        if (dist(n * 4) < T1 && !inProtect(n)) { seen[n] = 1; stack.push(n); }
      }
    }
    for (let q = 0; q < w * h; q++) {
      if (!seen[q]) continue;
      const i = q * 4, t = dist(i), a = Math.min(1, Math.max(0, (t - T0) / (T1 - T0)));
      if (a <= 0) { p[i + 3] = 0; continue; }
      for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, Math.max(0, Math.round((p[i + k] - bg[k] * (1 - a)) / a)));
      p[i + 3] = Math.round(p[i + 3] * a);
    }
  }
  if (job.keep) { // circle mask (coordinates in source pixels)
    const k = job.keep;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const sx = x + x0, sy = y + y0, r = Math.hypot(sx - k.cx, sy - k.cy);
      const tt = Math.min(1, Math.max(0, (sx - (k.cx - 60)) / 120)); const lim = k.leftR + (k.r - k.leftR) * tt; // blend radii across the centre line
      if (r > lim) { const i = (y * w + x) * 4; p[i + 3] = Math.round(p[i + 3] * Math.max(0, 1 - (r - lim) / 3)); }
    }
  }
  g.putImageData(d, 0, 0);
  // trim to visible content
  let mx = w, my = h, Mx = -1, My = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (p[(y * w + x) * 4 + 3] > 10) { if (x < mx) mx = x; if (x > Mx) Mx = x; if (y < my) my = y; if (y > My) My = y; }
  const cw = Mx - mx + 1, ch = My - my + 1, pad = 0.04, s = (SIZE * (1 - 2 * pad)) / Math.max(cw, ch);
  const out = document.getElementById("out"); out.width = SIZE; out.height = SIZE;
  const o = out.getContext("2d"); o.imageSmoothingQuality = "high";
  o.drawImage(c, mx, my, cw, ch, (SIZE - cw * s) / 2, (SIZE - ch * s) / 2, cw * s, ch * s);
  document.title = "done";
};
img.src = ${JSON.stringify(pathToFileURL(path.join(srcDir, job.src)).href)};
`;

for (const job of JOBS) {
  for (const size of [1024, 512, 256]) {
    const html = path.join(tmp, "cut.html");
    fs.writeFileSync(html, `<!DOCTYPE html><html><head><style>html,body{margin:0;background:transparent;overflow:hidden}canvas{display:block}</style></head><body><canvas id="out"></canvas><script>${script(job, size)}</script></body></html>`);
    const out = path.join(outDir, `icon-${job.key}-${size}.png`);
    execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--virtual-time-budget=4000", "--default-background-color=00000000", `--window-size=${size},${size}`, `--screenshot=${out}`, pathToFileURL(html).href], { stdio: "ignore" });
    console.log(path.basename(out));
  }
}

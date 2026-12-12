import { execFileSync, spawn } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";

const projectRoot = resolve(import.meta.dirname, "..");
const port = 4174;
const url = `http://127.0.0.1:${port}/`;
const reportPath = resolve(projectRoot, "lighthouse-homepage.json");
const lighthouseCli = resolve(projectRoot, "node_modules/lighthouse/cli/index.js");

const server = spawn(
  process.execPath,
  [resolve(projectRoot, "node_modules/vite/bin/vite.js"), "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"],
  { cwd: projectRoot, stdio: "inherit" },
);

async function waitForServer() {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
  }
  throw new Error(`Preview server did not start at ${url}`);
}

try {
  await waitForServer();

  const chromePath = chromium.executablePath();
  execFileSync(
    process.execPath,
    [
      lighthouseCli,
      url,
      `--chrome-path=${chromePath}`,
      "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
      "--only-categories=performance,accessibility,best-practices,seo",
      `--output-path=${reportPath}`,
      "--output=json",
      "--quiet",
    ],
    { cwd: projectRoot, stdio: "inherit" },
  );

  const report = JSON.parse(readFileSync(reportPath, "utf8"));
  const scores = Object.fromEntries(
    Object.entries(report.categories).map(([key, category]) => [key, Math.round(category.score * 100)]),
  );
  const cls = Number(report.audits["cumulative-layout-shift"]?.numericValue ?? 1);
  const lcp = Number(report.audits["largest-contentful-paint"]?.numericValue ?? 1);
  const consoleErrors = report.audits["errors-in-console"]?.score ?? 0;

  console.log("Lighthouse scores:", scores);
  console.log(`LCP: ${lcp} ms, CLS: ${cls}`);

  const failures = [];
  if (scores.performance < 90) failures.push(`performance ${scores.performance} < 90`);
  if (scores.accessibility < 95) failures.push(`accessibility ${scores.accessibility} < 95`);
  if (scores["best-practices"] < 95) failures.push(`best-practices ${scores["best-practices"]} < 95`);
  if (scores.seo < 95) failures.push(`seo ${scores.seo} < 95`);
  if (lcp >= 2_500) failures.push(`LCP ${lcp} ms >= 2500 ms`);
  if (cls >= 0.1) failures.push(`CLS ${cls} >= 0.1`);
  if (consoleErrors !== 1) failures.push("console errors were logged");

  if (failures.length) {
    console.error(`Lighthouse budget failures: ${failures.join(", ")}`);
    process.exitCode = 1;
  }
} finally {
  server.kill();
  rmSync(reportPath, { force: true });
}

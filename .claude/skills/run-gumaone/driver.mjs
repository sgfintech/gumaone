#!/usr/bin/env node
// Headless-Chromium REPL driver for the guma.one site.
// Reads one command per line from stdin (pipe a heredoc, or run under tmux).
// Run from the repo root:  node .claude/skills/run-gumaone/driver.mjs [--url URL] [--mobile]
// Commands: type `help`.
import { createRequire } from 'node:module';
import { mkdirSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const { chromium, devices } = require('playwright');

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
const BASE = (opt('--url', process.env.GUMA_URL || 'http://127.0.0.1:5173')).replace(/\/$/, '');
const SHOTS = opt('--out', process.env.GUMA_SHOTS || '/tmp/gumaone-shots');
mkdirSync(SHOTS, { recursive: true });

// The repo pins a newer @playwright/test than the browser baked into some containers.
// Try Playwright's own browser first, then fall back to a system Chromium.
async function launch() {
  try { return await chromium.launch(); }
  catch (e) {
    if (!/Executable doesn't exist/.test(e.message)) throw e;
    const exe = process.env.CHROMIUM_PATH || ['/opt/pw-browsers/chromium', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
    if (!exe) throw e;
    console.log(`[driver] bundled browser missing, using ${exe}`);
    return chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--headless=new'] });
  }
}

const browser = await launch();
let context, page;
const errors = [];
async function newContext(mobile) {
  if (context) await context.close();
  const base = mobile ? devices['iPhone 13'] : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
  context = await browser.newContext({ ...base, locale: 'en-PH', timezoneId: 'Asia/Manila', colorScheme: 'light' });
  page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('requestfailed', r => errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`));
}
await newContext(args.includes('--mobile'));

const ROUTES = ['/', '/pricing', '/faq', '/about', '/ecosystem', '/investors', '/partners', '/apps', '/signup', '/privacy-policy', '/terms-of-service', '/refund-policy'];
// One sample of each per-product route (src/App.jsx: /apps/:key, /sellers/:key, /waitlist/:key)
// plus a bad path, which should render PageNotFound with HTTP 200.
const PRODUCT_ROUTES = ['/apps/gumapulse', '/sellers/gumachat', '/waitlist/gumapay', '/no-such-page'];
// Continue numbering after files already in the folder so runs never overwrite each other.
let shotN = readdirSync(SHOTS).filter(f => /^\d+-.*\.png$/.test(f)).length;
const shotPath = (name) => path.join(SHOTS, `${String(++shotN).padStart(2, '0')}-${(name || 'shot').replace(/[^\w.-]+/g, '_')}.png`);
const url = (p) => /^https?:/.test(p) ? p : BASE + (p.startsWith('/') ? p : '/' + p);
const loc = (sel) => sel.startsWith('text=') || sel.startsWith('role=') ? page.locator(sel).first() : page.locator(sel).first();

const HELP = `commands:
  nav <path|url>            go to a route (e.g. nav /pricing), waits for network idle
  wait-for <selector>       wait until visible (css, text=..., role=link[name="..."])
  click <selector>          click first match
  fill <selector> <text>    fill an input (fires React onChange)
  press <key>               keyboard press (Enter, Tab, Escape...)
  wait <ms>                 sleep (only for animations; prefer wait-for)
  scroll <selector|bottom>  scroll an element into view, or to page bottom
  text [selector]           print innerText (default: main, else body), first 2000 chars
  count <selector>          number of matches
  eval <js>                 evaluate JS in the page, print JSON result
  shot [name]               viewport screenshot
  fullshot [name]           full-page screenshot (forces lazy sections to render)
  el-shot <selector> [name] screenshot one element
  mobile | desktop          switch to iPhone 13 / 1440x900 (new context)
  tour [all]                visit the 12 main routes (all: + one /apps, /sellers, /waitlist page and a 404),
                            full-page shot + error count each
  errors                    print and clear collected console/page/request errors
  url                       print current URL and title
  quit`;

async function run(line) {
  const [cmd, ...rest] = line.trim().split(/\s+/);
  const arg = line.trim().slice(cmd.length).trim();
  switch (cmd) {
    case 'help': return console.log(HELP);
    case 'nav': await page.goto(url(arg || '/'), { waitUntil: 'networkidle' }); return console.log(`ok ${page.url()} "${await page.title()}"`);
    case 'wait-for': await loc(arg).waitFor({ state: 'visible', timeout: 15000 }); return console.log('ok');
    case 'click': await loc(arg).click({ timeout: 10000 }); await page.waitForLoadState('networkidle').catch(() => {}); return console.log(`ok -> ${page.url()}`);
    case 'fill': { const [sel, ...t] = rest; await loc(sel).fill(t.join(' ')); return console.log('ok'); }
    case 'press': await page.keyboard.press(arg); return console.log('ok');
    case 'wait': await page.waitForTimeout(Number(arg) || 1000); return console.log('ok');
    case 'scroll':
      if (arg === 'bottom' || !arg) await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      else await loc(arg).scrollIntoViewIfNeeded();
      await page.waitForTimeout(600); return console.log('ok');
    case 'text': { const sel = arg || ((await page.locator('main').count()) ? 'main' : 'body'); return console.log((await loc(sel).innerText()).slice(0, 2000)); }
    case 'count': return console.log(await page.locator(arg).count());
    case 'eval': return console.log(JSON.stringify(await page.evaluate(arg), null, 2));
    case 'shot': { const p = shotPath(arg); await page.screenshot({ path: p }); return console.log(`saved ${p}`); }
    case 'fullshot': { const p = shotPath(arg); await revealAll(); await page.screenshot({ path: p, fullPage: true }); return console.log(`saved ${p}`); }
    case 'el-shot': { const [sel, name] = rest; const p = shotPath(name || 'element'); await loc(sel).screenshot({ path: p }); return console.log(`saved ${p}`); }
    case 'mobile': await newContext(true); return console.log('ok mobile (iPhone 13)');
    case 'desktop': await newContext(false); return console.log('ok desktop 1440x900');
    case 'tour':
      for (const r of arg === 'all' ? [...ROUTES, ...PRODUCT_ROUTES] : ROUTES) {
        const before = errors.length;
        const res = await page.goto(url(r), { waitUntil: 'networkidle' });
        const p = shotPath('tour' + (r === '/' ? '-home' : r));
        await revealAll(); await page.screenshot({ path: p, fullPage: true });
        const h1 = await page.locator('h1').first().innerText().catch(() => '(no h1)');
        console.log(`${res?.status()} ${r.padEnd(18)} errors+${errors.length - before}  h1="${h1.replace(/\s+/g, ' ').slice(0, 60)}"  ${p}`);
      }
      return;
    case 'errors': console.log(errors.length ? errors.join('\n') : 'no errors'); errors.length = 0; return;
    case 'url': return console.log(`${page.url()} "${await page.title()}"`);
    case 'quit': case 'exit': await browser.close(); process.exit(0);
    case '': case undefined: return;
    default: if (cmd.startsWith('#')) return; console.log(`unknown command: ${cmd} (try help)`);
  }
}

// Framer Motion whileInView sections stay at opacity 0 until scrolled past. Walk the page
// so a full-page screenshot shows every section, then return to the top.
async function revealAll() {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.7;
    for (let y = 0; y < document.body.scrollHeight; y += step) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
}

console.log(`[driver] ready base=${BASE} shots=${SHOTS}`);
const rl = readline.createInterface({ input: process.stdin, terminal: false });
const queue = [];
let busy = false;
rl.on('line', (l) => { queue.push(l); pump(); });
rl.on('close', () => { queue.push('quit'); pump(); });
async function pump() {
  if (busy) return; busy = true;
  while (queue.length) {
    const l = queue.shift();
    if (l.trim()) console.log(`> ${l.trim()}`);
    try { await run(l); } catch (e) { console.log(`ERR ${e.message.split('\n')[0]}`); }
  }
  busy = false;
}

---
name: run-gumaone
description: Build, run, and drive the guma.one marketing site (GUMA OS, Vite + React). Use when asked to start or run the site, take a screenshot of a page (desktop or mobile), click through a flow, check a page for console errors, build it, or run its Playwright tests.
---

The guma.one site is a Vite + React single-page app (Base44 template). You run it
with the Vite dev server and drive it with `.claude/skills/run-gumaone/driver.mjs`,
a headless-Chromium REPL that reads one command per line from stdin. All paths are
relative to the repo root.

## Prerequisites

Node 20+ (22 tested). No apt packages needed. The container's Chromium at
`/opt/pw-browsers/chromium` is used (see Gotchas).

## Setup

```bash
npm ci
```

No `.env.local` is needed. Without `VITE_BASE44_APP_ID` the Base44 client is never
created and every public page renders (Vite logs `Proxy not enabled`, which is fine).

## Run (agent path)

Start the dev server and wait for the port:

```bash
(npm run dev -- --host 127.0.0.1 --port 5173 --strictPort > /tmp/vite-dev.log 2>&1 &)
timeout 40 bash -c 'until curl -sf http://127.0.0.1:5173 >/dev/null; do sleep 1; done'
```

Drive it by piping commands to the driver:

```bash
node .claude/skills/run-gumaone/driver.mjs <<'EOF'
nav /pricing
click text=Monthly
eval [...document.querySelectorAll('*')].filter(e=>e.children.length===0&&/₱899|₱719/.test(e.textContent)).map(e=>e.textContent)
el-shot main pricing-monthly
mobile
nav /
click button[aria-label*="menu" i]
wait 1500
shot mobile-menu
errors
EOF
```

Expected: the Growth price changes from `₱719` (annual) to `₱899`, then
`errors` prints `no errors`. Screenshots land in `/tmp/gumaone-shots/`, numbered
in order (`01-pricing-monthly.png` ...). Numbers carry on across runs, so the newest
file has the highest number. Open them with the Read tool and look.

Check every public route at once (full-page screenshot, HTTP status, h1, and the count
of new console errors per page):

```bash
echo tour | node .claude/skills/run-gumaone/driver.mjs
```

Options: `--url http://127.0.0.1:4173` (another server), `--mobile` (start as
iPhone 13), `--out DIR` (screenshot folder). Type `help` for the full list.

| command | what it does |
|---|---|
| `nav <path>` | go to a route, wait for network idle |
| `wait-for <sel>` / `click <sel>` / `fill <sel> <text>` / `press <key>` | Playwright selectors: css, `text=...`, `role=link[name="..."]` |
| `wait <ms>` | sleep, only for animations |
| `text [sel]` / `count <sel>` / `eval <js>` | read the DOM |
| `shot [name]` / `fullshot [name]` / `el-shot <sel> [name]` | viewport, full page (scrolls first so sections appear), one element |
| `mobile` / `desktop` | switch to iPhone 13 or 1440x900 (new context, fresh page) |
| `tour` | all 12 public routes |
| `errors` | print and clear console errors, page errors and failed requests |

For step-by-step debugging, run it under tmux and send one command at a time:

```bash
tmux new-session -d -s guma -x 200 -y 50
tmux send-keys -t guma 'node .claude/skills/run-gumaone/driver.mjs' Enter
timeout 30 bash -c 'until tmux capture-pane -t guma -p | grep -q "driver] ready"; do sleep 0.3; done'
tmux send-keys -t guma 'nav /faq' Enter
timeout 30 bash -c 'until tmux capture-pane -t guma -p | grep -q "^ok http"; do sleep 0.3; done'
tmux capture-pane -t guma -p | grep -v '^$' | tail -3
tmux send-keys -t guma 'quit' Enter
```

Stop the dev server:

```bash
lsof -ti:5173 -sTCP:LISTEN | xargs -r kill
```

## Production build

This is what Vercel serves and what the e2e suite tests:

```bash
npm run build
(npm run preview -- --host 127.0.0.1 --port 4173 --strictPort > /tmp/vite-preview.log 2>&1 &)
timeout 30 bash -c 'until curl -sf http://127.0.0.1:4173 >/dev/null; do sleep 1; done'
echo -e "nav /faq\ntext h1\nerrors" | node .claude/skills/run-gumaone/driver.mjs --url http://127.0.0.1:4173
lsof -ti:4173 -sTCP:LISTEN | xargs -r kill
```

The build prints a "chunks larger than 500 kB" warning; it is not an error.

## Test

```bash
npm run lint
npx playwright test -c .claude/skills/run-gumaone/playwright.container.config.ts
```

The container config reuses `playwright.config.ts` but runs Chromium only, on the
system browser, with video and trace off. It builds and starts the preview server on
port 4173 itself (or reuses one already running). Takes about 3 minutes.

As of Dec 15, 2026: **6 pass, 15 fail** on `main`. The failures are stale tests, not a
broken container. They expect older homepage copy (for example the hero
`From chat to customer doorstep.`), old sections, and old visual snapshots, and axe
flags contrast on the small GCash/Maya badges. Two tests time out after 90 s on
`boundingBox` for sections that no longer exist. Compare against this baseline
before you blame your change.

## Run (human path)

`npm run dev`, then open http://localhost:5173. `base44 dev` (from the README) needs
the Base44 CLI and a login; it was not used here and isn't needed for the public site.

## Gotchas

- **The repo's Playwright doesn't match the container's browser.** `@playwright/test`
  1.66 wants `chromium_headless_shell-1259`, but `/opt/pw-browsers` has build 1243, and
  `npx playwright install` fails because `cdn.playwright.dev` is blocked. The driver
  falls back to `/opt/pw-browsers/chromium` by itself (it prints
  `bundled browser missing`). For the test suite, use the container config above.
  Override the browser with `CHROMIUM_PATH=...`.
- **Video and trace need ffmpeg-1013**, which is also missing. The stock config's
  `video: "retain-on-failure"` makes every test fail in `newPage` before it runs.
  The container config turns video and trace off.
- **Sections fade in on scroll** (Framer Motion `whileInView`). A plain full-page
  screenshot shows blank bands. `fullshot` and `tour` scroll the page first.
- **The mobile menu fades in.** A `shot` right after clicking the menu button shows the
  page through a see-through menu. That looks like a bug but is mid-animation. Add
  `wait 1500` first.
- **The Monthly/Annual toggle defaults to Annual.** Growth shows `₱719`, Pro `₱1,999`.
  Monthly shows `₱899` and `₱2,499`.
- **Every page has the same `<title>`.** Use `text h1` to confirm which route rendered.
- **Unknown routes return HTTP 200** (SPA fallback) and render `PageNotFound`. Check
  the h1, not the status.

## Troubleshooting

- `browserType.launch: Executable doesn't exist at /opt/pw-browsers/chromium_headless_shell-1259/...`:
  you launched the repo's Playwright without an `executablePath`. Use the driver or the
  container config.
- `browserContext.newPage: Executable doesn't exist at /opt/pw-browsers/ffmpeg-1013/ffmpeg-linux`:
  you ran the stock `playwright.config.ts`. Use the container config.
- `ReferenceError: __dirname is not defined in ES module scope` in a Playwright config:
  the package is `"type": "module"`. Use `fileURLToPath(import.meta.url)`.
- `Error: Port 5173 is already in use`: an old server is still up. Run
  `lsof -ti:5173 -sTCP:LISTEN | xargs -r kill`.

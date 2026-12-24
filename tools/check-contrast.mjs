#!/usr/bin/env node
/**
 * node tools/check-contrast.mjs — every licensed text ink against every ground
 * it may sit on, both schemes, 390 and 1440, worst pixel.
 *
 * Colour is measured by painting (DESIGN.md → a11y.contrast.
 * measure-by-painting-not-by-parsing): each ground is rendered in headless
 * Chrome from colors_and_type.css, and each ink is composited over every pixel
 * of the screenshot. A failure names the position it was found at, because a
 * contrast number without one is not a measurement (color.ink-ground-is-a-placement).
 *
 *   node tools/check-contrast.mjs                # exit 1 on a failure, 2 if it could not measure
 *   node tools/check-contrast.mjs --verbose      # every pair, not the binding one per ink and ground
 *   node tools/check-contrast.mjs --css <file>   # a proposed stylesheet
 *   CHROME=/path/to/chrome node tools/check-contrast.mjs
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return null;
  if (!args[i + 1]) die(`${name} needs a value`);
  return args[i + 1];
};
function die(msg) {
  console.error(`check-contrast: ${msg}`);
  process.exit(2);
}

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const cssFile = path.resolve(opt("--css") ?? path.join(root, "colors_and_type.css"));
const verbose = args.includes("--verbose");
const CHROME =
  process.env.CHROME ??
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"]
    .find((p) => fs.existsSync(p));
if (!CHROME) die("no Chrome found; set CHROME");
if (!fs.existsSync(cssFile)) die(`no stylesheet at ${cssFile}`);

const FLOOR = 4.5;
const VIEWPORTS = [[390, 844], [1440, 900]];
const SCHEMES = ["light", "dark"];

// Which ink is licensed on which ground. This table is the spec's, not a wish:
// add a pair only when DESIGN.md licenses it. --text-tertiary is absent because
// it is decorative.
const NEUTRAL = ["--text-primary", "--text-secondary"]; // a11y.contrast.band-is-bounded
const REPORT = ["--ink-success"]; // color.green-ink-is-one-token
// color.ink-switch-is-palette-wide + color.ink-needs-an-opaque-ground
const SEMANTIC = [
  { light: "--color-warning", dark: "--color-warning-soft" },
  { light: "--color-danger", dark: "--color-danger-soft" },
];
const plate = (cls, attrs = "") => `<div class="${cls}" ${attrs} data-plate></div>`;
const fill = (token) => `<div style="background:var(${token})" data-plate></div>`;
const GROUNDS = [
  { name: "aurora", html: "", inks: NEUTRAL },
  { name: "--canvas", html: fill("--canvas"), inks: [...NEUTRAL, ...REPORT, ...SEMANTIC] },
  ...["thin", "regular", "thick"].map((t) => ({
    name: `material-${t}`, html: plate(`material-${t}`), inks: [...NEUTRAL, ...REPORT], glass: true,
  })),
  ...["ultrathin", "chrome"].map((t) => ({
    name: `material-${t}`, html: plate(`material-${t}`), inks: NEUTRAL, glass: true,
  })),
  ...["cream", "parchment"].map((t) => ({
    name: `paper-${t}`, html: plate(`paper-${t}`, "data-paper"),
    inks: [...NEUTRAL, ...REPORT, "--color-warning", "--color-danger"], // stamps; paper keeps the light inks in both schemes
  })),
  ...["--color-action", "--color-action-hover", "--color-action-active"].map((t) => ({
    name: t, html: fill(t), inks: ["--color-action-label"],
  })),
];

// Failures waiting on a ruling. Each names its open RATIFY.md entry and holds
// only while that heading is in the queue: when the entry is ratified away, the
// pair must pass. Printed on every run, never silent.
const PENDING = [
  { ink: "--text-secondary", ground: /^paper-/, scheme: "dark", entry: "Secondary ink on lamp-lit paper falls under 4.5:1" },
  { ink: "--ink-success", ground: /^paper-/, scheme: "dark", entry: "Ink on lamp-lit paper in dark" },
  { ink: "--color-warning", ground: /^paper-/, scheme: "dark", entry: "Ink on lamp-lit paper in dark" },
  { ink: "--color-danger", ground: /^paper-/, scheme: "dark", entry: "Ink on lamp-lit paper in dark" },
];
const queue = fs.readFileSync(path.join(root, "RATIFY.md"), "utf8").split("\n");
const pendingFor = (r) =>
  PENDING.find((p) => p.ink === r.token && p.ground.test(r.ground) && p.scheme === r.scheme && queue.includes(`### ${p.entry}`));

const css = fs.readFileSync(cssFile, "utf8");
const page = (scheme, ground) => `<!doctype html><html class="${scheme === "dark" ? "dark" : ""}">
<style>${css}</style>
<style>html,body{margin:0;height:100%;overflow:hidden}
/* edges are not ground: the ring, the radius and the shadow come off */
[data-plate]{position:fixed;inset:0;z-index:1;box-shadow:none!important;border-radius:0!important}</style>
<body class="amendment-app">${ground.html}</body></html>`;

// Runs in the page. Inks are resolved by fillRect on the element they would
// inherit from, so [data-paper] scopes apply.
function measure(png, inks) {
  const host = document.querySelector("[data-plate]") ?? document.body;
  const probe = host.appendChild(document.createElement("i"));
  const ctx = Object.assign(document.createElement("canvas"), { width: 1, height: 1 })
    .getContext("2d", { willReadFrequently: true });
  const resolved = inks.map((token) => {
    if (!getComputedStyle(probe).getPropertyValue(token).trim()) return { token, missing: true };
    probe.style.color = `var(${token})`;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = getComputedStyle(probe).color;
    ctx.fillRect(0, 0, 1, 1);
    return { token, rgba: [...ctx.getImageData(0, 0, 1, 1).data] };
  });
  probe.remove();
  const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error("screenshot did not decode"));
    img.onload = () => {
      const c = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data;
      const seen = new Map(); // colour -> first pixel; a gradient repeats itself
      for (let i = 0; i < d.length; i += 4) {
        const key = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2];
        if (!seen.has(key)) seen.set(key, i / 4);
      }
      resolve({ width: c.width, height: c.height, colours: seen.size, inks: resolved.map((ink) => {
        if (ink.missing) return ink;
        const [r, gr, b, a] = ink.rgba;
        const k = a / 255;
        let worst = { ratio: Infinity };
        for (const [key, at] of seen) {
          const bg = [key >> 16, (key >> 8) & 255, key & 255];
          const L1 = lum(...[r, gr, b].map((v, n) => v * k + bg[n] * (1 - k)));
          const L2 = lum(...bg);
          const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          if (ratio < worst.ratio) worst = { ratio, x: at % c.width, y: Math.floor(at / c.width) };
        }
        return { token: ink.token, ...worst };
      }) });
    };
    img.src = `data:image/png;base64,${png}`;
  });
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "check-contrast-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
  "--force-color-profile=srgb", "--hide-scrollbars", "--no-first-run", "about:blank",
], { stdio: "ignore" });
const exited = new Promise((r) => chrome.once("exit", r));
const spawnFailed = new Promise((_, reject) => chrome.once("error", reject));

async function connect() {
  const portFile = path.join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100; i++) {
    const port = fs.existsSync(portFile) && fs.readFileSync(portFile, "utf8").split("\n")[0];
    if (port) {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const target = targets.find((t) => t.type === "page");
      if (target) {
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((r, j) => { ws.onopen = r; ws.onerror = () => j(new Error("devtools socket failed")); });
        const waiting = new Map();
        let id = 0;
        ws.onmessage = ({ data }) => {
          const m = JSON.parse(data);
          const p = waiting.get(m.id);
          if (!p) return;
          waiting.delete(m.id);
          m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result);
        };
        ws.onclose = () => { for (const p of waiting.values()) p.reject(new Error("Chrome closed")); };
        return (method, params = {}) => new Promise((resolve, reject) => {
          waiting.set(++id, { resolve, reject });
          ws.send(JSON.stringify({ id, method, params }));
        });
      }
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Chrome did not start");
}

const rows = [];
async function run() {
  const send = await connect();
  const { frameTree } = await send("Page.getFrameTree");
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  for (const [width, height] of VIEWPORTS) {
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    for (const reduced of [false, true]) {
      await send("Emulation.setEmulatedMedia", {
        features: [{ name: "prefers-reduced-transparency", value: reduced ? "reduce" : "no-preference" }],
      });
      for (const scheme of SCHEMES) {
        for (const ground of GROUNDS) {
          if (reduced && !ground.glass) continue;
          await send("Page.setDocumentContent", { frameId: frameTree.frame.id, html: page(scheme, ground) });
          await evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))");
          const { data } = await send("Page.captureScreenshot", { format: "png" });
          const inks = ground.inks.map((i) => (typeof i === "string" ? i : i[scheme]));
          const got = await evaluate(`(${measure})(${JSON.stringify(data)},${JSON.stringify(inks)})`);
          if (got.width !== width || got.height !== height)
            throw new Error(`asked for ${width}x${height}, painted ${got.width}x${got.height}`);
          // The guard on the guard: a gradient that did not paint reads as one flat, passing colour.
          if (ground.name === "aurora" && got.colours < 20) throw new Error(`the aurora did not paint (${scheme}, ${width})`);
          for (const ink of got.inks) {
            if (ink.missing) throw new Error(`${ink.token} is not defined in ${cssFile}`);
            rows.push({ ...ink, ground: ground.name + (reduced ? " (reduced transparency)" : ""), scheme, width });
          }
        }
      }
    }
  }
}

let error;
try {
  await Promise.race([run(), spawnFailed]);
} catch (e) {
  error = e;
} finally {
  if (chrome.pid && chrome.exitCode === null) {
    chrome.kill();
    await exited;
  }
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}
if (error) die(error.message);

// Floor, never round: 4.496 must not print as a passing 4.50.
const show = (r) =>
  `${(Math.floor(r.ratio * 100) / 100).toFixed(2).padStart(6)}:1  ${r.token} on ${r.ground}  [${r.scheme}, ${r.width}, at ${r.x},${r.y}]`;
const under = rows.filter((r) => r.ratio < FLOOR);
const failures = under.filter((r) => !pendingFor(r));
const verdict = (r) => {
  if (r.ratio >= FLOOR) return "";
  const p = pendingFor(r);
  return p ? `  PENDING: RATIFY.md, “${p.entry}”` : "  FAIL";
};
let listed = rows;
if (!verbose) {
  const binding = new Map();
  for (const r of rows) {
    const key = `${r.token}|${r.ground}|${verdict(r)}`; // a pending pair never hides a failing one
    if (!binding.has(key) || r.ratio < binding.get(key).ratio) binding.set(key, r);
  }
  listed = [...binding.values()];
}
for (const r of listed.sort((a, b) => a.ratio - b.ratio)) console.log(show(r) + verdict(r));
console.log(`\n${rows.length} pairs measured, ${failures.length} failing, ${under.length - failures.length} pending a ruling (floor ${FLOOR}:1)`);
process.exit(failures.length ? 1 : 0);

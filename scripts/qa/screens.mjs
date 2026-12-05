#!/usr/bin/env node
// Full-page screenshots for design review, at the review widths.
//
//   node scripts/qa/screens.mjs <base-url> <out-dir> [paths...] [--widths 390,820,1440] [--scale 1]
//
// Scrolls each page first so lazy images and reveal animations have run. Proxy-aware,
// like crawl.mjs. Files are named <path>-<width>.png ("_home" for "/").
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const args = process.argv.slice(2);
const flag = (k, d) => {
  const i = args.indexOf(`--${k}`);
  if (i === -1) return d;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const widths = flag("widths", "390,1440").split(",").map(Number);
const scale = Number(flag("scale", "1"));
const [base, out, ...paths] = args;
if (!base || !out) {
  console.error("Usage: node scripts/qa/screens.mjs <base-url> <out-dir> [paths...] [--widths 390,1440] [--scale 1]");
  process.exit(2);
}
mkdirSync(out, { recursive: true });

const proxy = base.startsWith("https:") && process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined;
const browser = await chromium.launch(proxy ? { proxy } : {});
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: width < 600 ? 844 : 900 }, deviceScaleFactor: scale });
  for (const path of paths.length ? paths : ["/"]) {
    await page.goto(new URL(path, base).href, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(600);
    const name = `${path === "/" ? "_home" : path.replace(/[/#?]+/g, "_").replace(/^_/, "")}-${width}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    console.log(`${out}/${name}`);
  }
  await page.close();
}
await browser.close();

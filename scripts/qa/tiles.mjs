#!/usr/bin/env node
// Screen-by-screen shots of one page, the way the design-taste-frontend judge frames it: the
// viewport at scrollY = k x height, after scrolling down through the page (so scroll moments run).
//   node scripts/qa/tiles.mjs <url> <out-dir> [--sizes 1440x900,390x844]
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const [url, out] = process.argv.slice(2);
const i = process.argv.indexOf("--sizes");
const sizes = (i > -1 ? process.argv[i + 1] : "1440x900,390x844").split(",").map((s) => s.split("x").map(Number));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const [width, height] of sizes) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const n = Math.ceil(total / height);
  for (let k = 0; k < n; k++) {
    await page.evaluate((y) => window.scrollTo(0, y), k * height);
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/${width}-${String(k).padStart(2, "0")}.jpg`, type: "jpeg", quality: 70 });
  }
  console.log(`${width}x${height}: ${n} screens, page ${total}px`);
  await page.close();
}
await browser.close();

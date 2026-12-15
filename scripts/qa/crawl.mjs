// Crawls a built or live site from "/" and reports broken internal links, missing anchors,
// broken images, sideways scrolling at 390px, unexpected external links and console errors.
// Usage: node scripts/qa/crawl.mjs http://localhost:4173
// Uses the pre-installed Playwright (require('playwright') from any directory) and the
// HTTPS proxy from the environment if one is set.
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = (process.argv[2] || "http://localhost:4173").replace(/\/$/, "");
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const ALLOWED_EXTERNAL = [/^https:\/\/wa\.me\/254705563546(\?text=.+)?$/, /^tel:\+254705563546$/];

const browser = await chromium.launch(proxy && BASE.startsWith("https") ? { proxy: { server: proxy } } : {});
const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()}: ${m.text()}`));
page.on("pageerror", (e) => errors.push(`${page.url()}: ${e.message}`));

const seen = new Set();
const queue = ["/"];
const problems = [];
const external = new Set();
const assetCache = new Map();
const check = async (url, from) => {
  if (!assetCache.has(url)) assetCache.set(url, (await page.request.get(url)).status());
  if (assetCache.get(url) !== 200) problems.push(`${from}: ${url} -> ${assetCache.get(url)}`);
};

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
  if (!res || res.status() !== 200) {
    problems.push(`${path} -> ${res?.status()}`);
    continue;
  }
  const info = await page.evaluate(() => ({
    links: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
    ids: [...document.querySelectorAll("[id]")].map((e) => e.id),
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    media: [...document.querySelectorAll("img[src], video[src], video source[src], video[poster]")].map(
      (e) => e.getAttribute("src") || e.getAttribute("poster"),
    ),
  }));
  if (info.overflow > 0) problems.push(`${path}: sideways scrolling ${info.overflow}px at 390px`);
  for (const src of info.media) await check(new URL(src, BASE + path).href, path);
  for (const h of info.links) {
    if (h.startsWith("#")) {
      if (h.length > 1 && !info.ids.includes(h.slice(1))) problems.push(`${path}: missing anchor ${h}`);
      continue;
    }
    if (/^(https?:|tel:|mailto:|sms:)/.test(h) && !h.startsWith(BASE)) {
      external.add(h);
      continue;
    }
    const u = new URL(h, BASE + path);
    if (/\.(svg|png|webp|jpe?g|avif|mp4|webm|pdf)$/i.test(u.pathname)) {
      await check(u.href, path);
      continue;
    }
    const p = u.pathname + u.search;
    if (!seen.has(p)) queue.push(p);
  }
}

const unexpected = [...external].filter((h) => !ALLOWED_EXTERNAL.some((r) => r.test(h)));
console.log(`Pages: ${seen.size}`);
console.log(`External links: ${external.size} (not WhatsApp/phone: ${unexpected.length})`);
unexpected.forEach((h) => console.log(`  review: ${h}`));
console.log(problems.length ? `Problems:\n  ${problems.join("\n  ")}` : "Problems: none");
console.log(errors.length ? `Console errors:\n  ${errors.join("\n  ")}` : "Console errors: none");
await browser.close();
process.exit(problems.length || errors.length ? 1 : 0);

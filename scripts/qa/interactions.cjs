/* eslint-disable @typescript-eslint/no-require-imports -- plain Node script, uses the pre-installed Playwright */
const { chromium } = require("playwright");
// Interaction checks for the design-system components. Usage: node scripts/qa/interactions.cjs [base-url]
const base = (process.argv[2] || "http://localhost:4321") + "/design-system";
let failed = 0;
const ok = (c, m) => { if (!c) failed++; console.log(`${c ? "PASS" : "FAIL"} ${m}`); };
(async () => {
  const b = await chromium.launch();
  // 1. Normal motion
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const vids = [];
  p.on("request", r => { if (/\.(mp4|webm)$/.test(r.url())) vids.push(r.url()); });
  await p.goto(base, { waitUntil: "networkidle" });
  ok(vids.length === 0, `no video bytes before scroll (${vids.length})`);
  await p.locator("#media").scrollIntoViewIfNeeded();
  await p.waitForTimeout(1500);
  const loop = p.locator("#media video").first();
  ok(await loop.evaluate(v => !v.paused), "loop plays when in view");
  await p.getByRole("button", { name: /Pause video/ }).click();
  ok(await loop.evaluate(v => v.paused), "pause button pauses loop");
  const plays = p.getByRole("button", { name: /^Play video: Test clip/ });
  await plays.nth(0).click(); await p.waitForTimeout(800);
  const rail = p.locator('[aria-label="Test video clips"] video');
  ok(await rail.nth(0).evaluate(v => !v.paused), "rail clip 1 plays");
  await plays.nth(0).click(); await p.waitForTimeout(800); // clip 2 is now first remaining play button
  ok(await rail.nth(0).evaluate(v => v.paused), "starting clip 2 pauses clip 1");
  // Lightbox
  const first = p.locator("#gallery ul a").first();
  await first.click();
  const dlg = p.locator("#gallery dialog");
  ok(await dlg.evaluate(d => d.open), "lightbox opens");
  await p.keyboard.press("ArrowRight");
  ok((await dlg.getAttribute("aria-label")).includes("picture 2"), "arrow key moves to picture 2");
  await p.keyboard.press("Escape");
  ok(!(await dlg.evaluate(d => d.open)), "Escape closes");
  ok(await first.evaluate(a => a === document.activeElement), "focus returns to opener");
  await p.close();
  // 2. Reduced motion
  p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const v2 = [];
  p.on("request", r => { if (/\.(mp4|webm)$/.test(r.url())) v2.push(r.url()); });
  await p.goto(base, { waitUntil: "networkidle" });
  await p.locator("#media").scrollIntoViewIfNeeded(); await p.waitForTimeout(1500);
  ok(v2.length === 0, `reduced motion: no autoplay video bytes (${v2.length})`);
  // Mobile menu
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.locator("header summary").click();
  ok(await p.locator("header details").evaluate(d => d.open), "phone menu opens");
  await p.keyboard.press("Escape");
  ok(!(await p.locator("header details").evaluate(d => d.open)), "Escape closes phone menu");
  const sw = await p.evaluate(() => document.documentElement.scrollWidth);
  ok(sw <= 390, `no sideways scroll at 390 (${sw})`);
  await b.close();
  process.exit(failed ? 1 : 0);
})();

#!/usr/bin/env node
// Encode one image into the responsive variants the site serves (docs/redesign/media-spec.md):
// AVIF (q50) and WebP (q75) at each width, never upscaled. Prints and saves an ImageAsset
// JSON manifest for src/content.
//
//   node scripts/media/encode-image.mjs <input> <name> [--widths 1600,800] [--ratio 3:2]
//        [--source real|illustration|sample] [--alt "..."] [--out public/media]
//
// --ratio crops to that aspect ratio (centre) before resizing. sharp comes with Next.js.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const args = process.argv.slice(2);
const [input, name] = args;
if (!input || !name || input.startsWith("--")) {
  console.error("Usage: node scripts/media/encode-image.mjs <input> <name> [--widths 1600,800] [--ratio 3:2] [--source real|illustration|sample] [--alt text] [--out dir]");
  process.exit(2);
}
const flag = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i > -1 ? args[i + 1] : d;
};
const widths = flag("widths", "1600,800").split(",").map(Number).sort((a, b) => b - a);
const ratio = flag("ratio");
const source = flag("source", "sample");
const alt = flag("alt", "TODO: describe the picture");
const outDir = flag("out", "public/media");
if (!["real", "illustration", "sample"].includes(source)) throw new Error(`--source must be real, illustration or sample`);

await mkdir(outDir, { recursive: true });
const publicBase = "/" + path.relative("public", outDir).split(path.sep).join("/");

// Load once (SVGs rasterised at high density), crop to ratio if asked.
let base = sharp(input, { density: 300 }).rotate();
const meta = await base.metadata();
let w0 = meta.width;
let h0 = meta.height;
if (ratio) {
  const [rw, rh] = ratio.split(":").map(Number);
  const target = rw / rh;
  if (w0 / h0 > target) w0 = Math.round(h0 * target);
  else h0 = Math.round(w0 / target);
  base = base.resize(w0, h0, { fit: "cover", position: "centre" });
}
const master = await base.toBuffer();

const made = [];
for (const w of widths) {
  const width = Math.min(w, w0);
  const height = Math.round((h0 / w0) * width);
  const img = () => sharp(master).resize(width, height);
  const stem = `${name}-${width}`;
  await img().avif({ quality: 50, effort: 6 }).toFile(path.join(outDir, `${stem}.avif`));
  await img().webp({ quality: 75 }).toFile(path.join(outDir, `${stem}.webp`));
  made.push({ width, height, stem });
}

const unique = [...new Map(made.map((m) => [m.width, m])).values()];
const largest = unique[0];
const set = (ext) => unique.map((m) => `${publicBase}/${m.stem}.${ext} ${m.width}w`).join(", ");
const asset = {
  src: `${publicBase}/${largest.stem}.webp`,
  alt,
  width: largest.width,
  height: largest.height,
  sources: [
    { type: "image/avif", srcSet: set("avif") },
    { type: "image/webp", srcSet: set("webp") },
  ],
  source,
};
await writeFile(path.join(outDir, `${name}.json`), JSON.stringify(asset, null, 2) + "\n");
console.log(JSON.stringify(asset, null, 2));

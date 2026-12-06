#!/usr/bin/env node
// Makes a labelled "Photo to come" image for every homepage photo slot that has no real
// photograph yet, encoded like a real one (scripts/media/encode-image.mjs), so the page
// renders finished and a real upload replaces it file for file:
//
//   node scripts/media/encode-image.mjs <photo.jpg> <slot> --out public/media/home --source real --alt "..." --widths 2400,1600,800
//
// A slot whose manifest already says "source": "real" is never overwritten.
//   node scripts/media/placeholder-slots.mjs
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const OUT = "public/media/home";
// bare: no label baked in; the homepage labels these frames in HTML, readable at any size
const slots = [
  { id: "hero", w: 2400, h: 1300, widths: "2400,1600,800", label: "A development at golden hour, wide", bare: true },
  { id: "hero-thumb-1", w: 800, h: 500, widths: "800,400", label: "The development, close", bare: true },
  { id: "hero-thumb-2", w: 800, h: 500, widths: "800,400", label: "The view from the plots", bare: true },
  { id: "banner", w: 2400, h: 760, widths: "2400,1600,800", label: "Drone view of the land", bare: true },
  { id: "plot-frame", w: 1600, h: 1067, widths: "1600,800", label: "A plot, wide" },
];


const dir = mkdtempSync(path.join(tmpdir(), "slots-"));
for (const [n, s] of slots.entries()) {
  const manifest = path.join(OUT, `${s.id}.json`);
  if (existsSync(manifest) && JSON.parse(readFileSync(manifest, "utf8")).source === "real") {
    console.log(`${s.id}: real photograph in place, skipped`);
    continue;
  }
  const cx = s.w * [0.7, 0.8, 0.3, 0.55, 0.65][n], cy = s.h * [0.7, 0.3, 0.75, 0.5, 0.6][n], u = Math.min(s.w, s.h) / 9;
  const rings = Array.from({ length: 9 }, (_, i) => `<ellipse cx="${cx}" cy="${cy}" rx="${(i + 1) * u * 1.5}" ry="${(i + 1) * u}"/>`).join("");
  const fs = Math.round(Math.min(s.w, s.h) / 16);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d1c6"/><stop offset="1" stop-color="#b9b0a3"/></linearGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="${Math.max(2, s.w / 800)}">${rings}</g>
  ${s.bare ? "" : `<g font-family="Arial, sans-serif" fill="#2b2a28">
    <text x="${s.w * 0.06}" y="${s.h * 0.12 + fs}" font-size="${fs * 0.55}" letter-spacing="${fs * 0.08}" fill="#4a4640" font-weight="bold">PHOTO TO COME</text>
    <text x="${s.w * 0.06}" y="${s.h * 0.12 + fs * 2.4}" font-size="${fs}">${s.label}</text>
  </g>`}
</svg>`;
  const file = path.join(dir, `${s.id}.svg`);
  writeFileSync(file, svg);
  execFileSync(
    "node",
    ["scripts/media/encode-image.mjs", file, s.id, "--out", OUT, "--widths", s.widths, "--source", "sample", "--alt", `Photo to come: ${s.label.toLowerCase()}`],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
  console.log(`${s.id}: placeholder written`);
}

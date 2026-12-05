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
const slots = [
  { id: "hero", w: 2400, h: 1000, widths: "2400,1600,800", label: "Wide view of a development" },
  { id: "step-message", w: 1600, h: 1200, widths: "1600,800", label: "The office or the team on WhatsApp" },
  { id: "step-visit", w: 1600, h: 1200, widths: "1600,800", label: "A site visit on the land" },
  { id: "step-beacons", w: 1600, h: 1200, widths: "1600,800", label: "A beacon at a plot corner" },
  { id: "step-paperwork", w: 1600, h: 1200, widths: "1600,800", label: "Signing at the office" },
  { id: "promise", w: 1200, h: 1500, widths: "1200,600", label: "The land, tall frame" },
];

const dir = mkdtempSync(path.join(tmpdir(), "slots-"));
for (const [n, s] of slots.entries()) {
  const manifest = path.join(OUT, `${s.id}.json`);
  if (existsSync(manifest) && JSON.parse(readFileSync(manifest, "utf8")).source === "real") {
    console.log(`${s.id}: real photograph in place, skipped`);
    continue;
  }
  const cx = s.w * [0.72, 0.85, 0.3, 0.6, 0.15, 0.5][n], cy = s.h * [0.56, 0.2, 0.8, 0.45, 0.3, 0.75][n], u = Math.min(s.w, s.h) / 9;
  const rings = Array.from({ length: 9 }, (_, i) => `<ellipse cx="${cx}" cy="${cy}" rx="${(i + 1) * u * 1.5}" ry="${(i + 1) * u}"/>`).join("");
  const fs = Math.round(Math.min(s.w, s.h) / 16);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w}" height="${s.h}">
  <rect width="100%" height="100%" fill="#12301a"/>
  <g fill="none" stroke="#c9a56a" stroke-opacity="0.22" stroke-width="${Math.max(2, s.w / 800)}">${rings}</g>
  <g font-family="Georgia, serif" fill="#fbf8f2">
    <text x="${s.w * 0.06}" y="${s.h * 0.12 + fs}" font-size="${fs * 0.55}" letter-spacing="${fs * 0.08}" fill="#c9a56a" font-family="Arial, sans-serif" font-weight="bold">PHOTO TO COME</text>
    <text x="${s.w * 0.06}" y="${s.h * 0.12 + fs * 2.4}" font-size="${fs}">${s.label}</text>
  </g>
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

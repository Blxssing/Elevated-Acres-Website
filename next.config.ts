import type { NextConfig } from "next";

// Static export: the site builds to plain HTML/CSS in /out, so it can be hosted anywhere
// and needs no server. Cache Components and Partial Prefetching are not supported with
// static export (see node_modules/next/dist/docs/app/guides/static-exports.md), so they
// are left off. Images are pre-sized in public/brand, so Next's optimizer is not needed.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

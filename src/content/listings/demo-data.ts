// DEMO DATA: STAGING CONTENT ONLY, NOT ELEVATED ACRES INVENTORY.
//
// Three demo plots supplied by the owner (6 December 2026) so the listing pages can be
// reviewed with realistic sizes and prices. Each price is a public-market example for layout
// only; it is not an Elevated Acres offer. Project names, map pins, title status, payment
// terms, availability and amenities were not supplied and show "To be confirmed".
//
// Every record has `sample: true`, which puts "DEMO — NOT A REAL LISTING" on it everywhere.
// ./index.ts serves these records on preview and local builds only, never on the production
// site, so they stay out of production pages, search indexing, structured data and sitemaps.
// Replace this file with the society's own records; never edit these into "real" ones.

import plotFrame from "../../../public/media/home/plot-frame.json";
import type { GalleryImage, Location, Project } from "./types";

// Labelled "Photo to come" frames until the society's own photographs arrive.
const photoToCome = (alt: string): GalleryImage => ({ ...(plotFrame as GalleryImage), alt: `Photo to come: ${alt}` });

const PRICE_NOTE = "Demo reference price: a public-market example for layout only, not an Elevated Acres offer.";

const demoBody = (area: string) => [
  `This is a demo listing for the ${area} area, there to show how a plot page will look. It is not Elevated Acres inventory.`,
  "The project name, exact location, title documents, payment terms, availability and access have not been supplied and are to be confirmed by the society.",
];

export const demoLocations: Location[] = [
  {
    slug: "juja",
    name: "Juja area",
    county: "Kiambu County",
    summary: "Demo location page. Details to be confirmed by the society.",
    body: ["Demo location page, there to show the layout. The society will describe the area in its own words."],
    sample: true,
  },
  {
    slug: "kitengela",
    name: "Kitengela area",
    county: "Kajiado County",
    summary: "Demo location page. Details to be confirmed by the society.",
    body: ["Demo location page, there to show the layout. The society will describe the area in its own words."],
    sample: true,
  },
  {
    slug: "kantafu",
    name: "Kantafu area",
    county: "Machakos County",
    summary: "Demo location page. Details to be confirmed by the society.",
    body: ["Demo location page, there to show the layout. The society will describe the area in its own words."],
    sample: true,
  },
];

export const demoProjects: Project[] = [
  {
    slug: "demo-plot-juja",
    name: "Demo plot, Juja area",
    location: "juja",
    summary: "A demo ⅛-acre plot listing. Project name and exact location not supplied.",
    body: demoBody("Juja"),
    plots: [{ size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 3_995_000 }],
    priceNote: PRICE_NOTE,
    features: [],
    directions: "Exact location and map pin not supplied.",
    gallery: [photoToCome("demo plot, Juja area")],
    sample: true,
  },
  {
    slug: "demo-plot-kitengela",
    name: "Demo plot, Kitengela area",
    location: "kitengela",
    summary: "A demo 50 × 100 ft plot listing. Project name and exact location not supplied.",
    body: demoBody("Kitengela"),
    plots: [{ size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 1_700_000 }],
    priceNote: PRICE_NOTE,
    features: [],
    directions: "Exact location and map pin not supplied.",
    gallery: [photoToCome("demo plot, Kitengela area")],
    sample: true,
  },
  {
    slug: "demo-plot-kantafu",
    name: "Demo plot, Kantafu area",
    location: "kantafu",
    summary: "A demo ⅛-acre plot listing. Project name and exact location not supplied.",
    body: demoBody("Kantafu"),
    plots: [{ size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 1_500_000 }],
    priceNote: PRICE_NOTE,
    features: [],
    directions: "Exact location and map pin not supplied.",
    gallery: [photoToCome("demo plot, Kantafu area")],
    sample: true,
  },
];

// SAMPLE DATA. Every place, project, price and title status in this file is fictional. It
// exists only so the listing pages can be designed and reviewed before the society
// supplies its real records. Every record has `sample: true`, which puts a SAMPLE label on
// the page. Replace this file (or the functions in ./index.ts) with the society's own data
// or a CMS; never edit these records into "real" ones.

import type { GalleryImage, Location, Project } from "./types";

// The sample scenes, encoded by scripts/media/encode.sh into AVIF and WebP at 1600 and 800.
const g = (n: 1 | 2 | 3 | 4, alt: string): GalleryImage => ({
  src: `/media/sample-scene-${n}-1600.webp`,
  alt: `Sample illustration, not a photo of real land: ${alt}`,
  width: 1600,
  height: 1067,
  sources: [
    { type: "image/avif", srcSet: `/media/sample-scene-${n}-1600.avif 1600w, /media/sample-scene-${n}-800.avif 800w` },
    { type: "image/webp", srcSet: `/media/sample-scene-${n}-1600.webp 1600w, /media/sample-scene-${n}-800.webp 800w` },
  ],
  source: "sample",
});

export const sampleLocations: Location[] = [
  {
    slug: "sample-ridge",
    name: "Sample Ridge",
    county: "Sample County",
    summary: "A fictional hillside area used to show how a location page will look.",
    body: [
      "Sample Ridge is not a real place. It stands in for a location the society sells land in, so the page layout can be reviewed.",
      "On the real page, this text will describe the area: how far it is from the nearest town, the roads, water and power, schools and markets nearby.",
    ],
    sample: true,
  },
  {
    slug: "sample-valley",
    name: "Sample Valley",
    county: "Sample County",
    summary: "A fictional valley area, with sample projects at two price points.",
    body: [
      "Sample Valley is not a real place. It shows how a location with several projects is presented.",
      "The real page will cover access, services and what is being built in the area.",
    ],
    sample: true,
  },
  {
    slug: "sample-plains",
    name: "Sample Plains",
    county: "Sample County",
    summary: "A fictional flat area, used to show larger plot sizes.",
    body: [
      "Sample Plains is not a real place. It shows how larger plots and longer payment plans are presented.",
      "The real page will describe the area in the society's own words.",
    ],
    sample: true,
  },
];

export const sampleProjects: Project[] = [
  {
    slug: "sample-ridge-gardens",
    name: "Sample Ridge Gardens",
    location: "sample-ridge",
    summary: "Fictional hillside plots with a view, shown to test the project page.",
    body: [
      "This is a sample project. The name, prices, plot sizes and title status are invented for design review.",
      "A real project page will describe the land, its boundaries and beacons, access road, water and power, and what members can build.",
    ],
    plots: [
      { size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 450_000, instalmentPrice: 495_000, available: 12 },
      { size: "quarter-acre", dimensions: "100 × 100 ft", cashPrice: 850_000, instalmentPrice: 935_000, available: 5 },
    ],
    paymentPlan: { minDeposit: 50_000, maxMonths: 12, summary: "Deposit, then equal monthly payments for up to 12 months" },
    titleStatus: "ready-title",
    features: ["Graded access road", "Water on site", "Power nearby", "Beacons in place"],
    directions: "Sample directions: a short drive from a fictional town centre on a graded road.",
    gallery: [g(1, "rolling hills with plot boundaries"), g(2, "marked plots and beacons"), g(3, "access road to the plots")],
    sample: true,
  },
  {
    slug: "sample-ridge-heights",
    name: "Sample Ridge Heights",
    location: "sample-ridge",
    summary: "Fictional larger plots higher up the ridge.",
    body: [
      "This is a sample project, invented for design review.",
      "A real project page will describe the land in the society's own words.",
    ],
    plots: [
      { size: "quarter-acre", dimensions: "100 × 100 ft", cashPrice: 1_100_000, instalmentPrice: 1_210_000 },
      { size: "half-acre", dimensions: "100 × 200 ft", cashPrice: 2_000_000, instalmentPrice: 2_200_000 },
    ],
    paymentPlan: { minDeposit: 150_000, maxMonths: 18, summary: "Deposit, then equal monthly payments for up to 18 months" },
    titleStatus: "title-in-process",
    features: ["Murram road", "Borehole planned", "Gated entrance"],
    directions: "Sample directions: continue past the fictional Sample Ridge Gardens to the top of the ridge.",
    gallery: [g(2, "plots laid out on a slope"), g(4, "entrance gate to the site")],
    sample: true,
  },
  {
    slug: "sample-valley-court",
    name: "Sample Valley Court",
    location: "sample-valley",
    summary: "Fictional starter plots close to a sample market centre.",
    body: [
      "This is a sample project, invented for design review.",
      "A real project page will describe the land in the society's own words.",
    ],
    plots: [{ size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 300_000, instalmentPrice: 340_000, available: 20 }],
    paymentPlan: { minDeposit: 30_000, maxMonths: 12, summary: "Deposit, then equal monthly payments for up to 12 months" },
    titleStatus: "ready-title",
    features: ["Near a market centre", "Water on site", "Power on site"],
    directions: "Sample directions: off the main road, beside a fictional market.",
    gallery: [g(3, "road through the valley"), g(1, "open land in the valley")],
    sample: true,
  },
  {
    slug: "sample-valley-meadows",
    name: "Sample Valley Meadows",
    location: "sample-valley",
    summary: "Fictional quarter-acre plots on level ground.",
    body: [
      "This is a sample project, invented for design review.",
      "A real project page will describe the land in the society's own words.",
    ],
    plots: [
      { size: "eighth-acre", dimensions: "50 × 100 ft", cashPrice: 380_000, instalmentPrice: 420_000 },
      { size: "quarter-acre", dimensions: "100 × 100 ft", cashPrice: 700_000, instalmentPrice: 780_000 },
    ],
    paymentPlan: { minDeposit: 40_000, maxMonths: 24, summary: "Deposit, then equal monthly payments for up to 24 months" },
    titleStatus: "mother-title-subdivision",
    features: ["Level ground", "Graded access road"],
    directions: "Sample directions: two fictional kilometres past Sample Valley Court.",
    gallery: [g(1, "level land with plot boundaries"), g(2, "beacons marking a plot corner")],
    sample: true,
  },
  {
    slug: "sample-plains-acres",
    name: "Sample Plains Acres",
    location: "sample-plains",
    summary: "Fictional half-acre and one-acre plots for farming or a home.",
    body: [
      "This is a sample project, invented for design review.",
      "A real project page will describe the land in the society's own words.",
    ],
    plots: [
      { size: "half-acre", dimensions: "100 × 200 ft", cashPrice: 900_000, instalmentPrice: 1_000_000, available: 8 },
      { size: "one-acre", dimensions: "200 × 200 ft", cashPrice: 1_650_000, instalmentPrice: 1_850_000, available: 3 },
    ],
    paymentPlan: { minDeposit: 100_000, maxMonths: 24, summary: "Deposit, then equal monthly payments for up to 24 months" },
    titleStatus: "ready-title",
    features: ["Suitable for farming", "Seasonal stream nearby", "Murram road"],
    directions: "Sample directions: on a fictional road across the plains.",
    gallery: [g(1, "wide open plains"), g(3, "road across the plains"), g(4, "site entrance")],
    sample: true,
  },
];

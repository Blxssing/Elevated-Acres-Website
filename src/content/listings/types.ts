// Listing types. These are the shapes a CMS must return when it replaces the local data
// files. Keep them plain JSON (no functions, no Dates) so any CMS can supply them.

/** Kenya shillings, whole shillings. */
export type KES = number;

/** Standard plot sizes, as sold in Kenya. Used by the size filter. */
export type PlotSize = "eighth-acre" | "quarter-acre" | "half-acre" | "one-acre";

/** Title status, in the order a buyer would prefer. */
export type TitleStatus = "ready-title" | "title-in-process" | "mother-title-subdivision";

export type Location = {
  slug: string;
  name: string;
  county: string;
  summary: string;
  /** Plain paragraphs for the location page. */
  body: string[];
  /** True for fictional data made for design review. Shown with a SAMPLE label everywhere. */
  sample: boolean;
};

export type PlotOption = {
  size: PlotSize;
  /** Dimensions as advertised, e.g. "50 × 100 ft". */
  dimensions: string;
  cashPrice: KES;
  /** Total price when paid in instalments, if different from cash. */
  instalmentPrice: KES;
  /** Plots left, if the society publishes it. */
  available?: number;
};

export type PaymentPlan = {
  /** Smallest deposit accepted, in shillings. */
  minDeposit: KES;
  /** Longest instalment period, in months. */
  maxMonths: number;
  /** One-line plain description, e.g. "Deposit, then equal monthly payments". */
  summary: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  /** Slug of a Location. */
  location: string;
  summary: string;
  body: string[];
  plots: PlotOption[];
  paymentPlan: PaymentPlan;
  titleStatus: TitleStatus;
  /** Things on or near the site, e.g. "Water on site". */
  features: string[];
  /** Real coordinates only. Leave out for sample data, so no real place is implied. */
  coordinates?: { lat: number; lng: number };
  /** How to get there, in words. */
  directions: string;
  gallery: GalleryImage[];
  sample: boolean;
};

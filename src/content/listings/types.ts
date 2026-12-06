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
  /** Total price when paid in instalments, if different from cash. Unset: to be confirmed. */
  instalmentPrice?: KES;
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

/**
 * Where a picture or video came from. "real": the society's own photos or footage of that
 * place. "illustration": AI-generated or drawn; must be labelled "Illustration" on the site
 * and never shown as a real development. "sample": made for design review only.
 */
export type MediaSource = "real" | "illustration" | "sample";

/** One pre-encoded format of an image, e.g. AVIF at several widths. */
export type ImageSourceSet = { type: "image/avif" | "image/webp"; srcSet: string };

export type GalleryImage = {
  /** Fallback file (JPEG, WebP or SVG). */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Modern formats from scripts/media/encode.sh, best first. */
  sources?: ImageSourceSet[];
  /** Defaults to "sample" while sample data is in use. */
  source?: MediaSource;
  credit?: string;
};

export type ImageAsset = GalleryImage;

export type VideoFile = { src: string; type: "video/mp4" | "video/webm" };

export type VideoAsset = {
  title: string;
  /** Desktop or landscape encodes, best first (WebM, then MP4). */
  files: VideoFile[];
  poster: ImageAsset;
  /** Optional portrait encode for phones (under 768px). */
  mobile?: { files: VideoFile[]; poster: ImageAsset };
  /** WebVTT captions; required when the video has speech. */
  captions?: string;
  durationSeconds?: number;
  source: MediaSource;
};

/** How the society is connected to a development. Shown to buyers. */
export type DevelopmentKind = "owned" | "managed" | "authorised";

export type Amenity = {
  name: string;
  /** As the society states it, e.g. "2 km" or "10 minutes' drive". */
  distance?: string;
};

export type Faq = { question: string; answer: string };

export type ProjectDocument = {
  label: string;
  /** "on-request": shared on WhatsApp or at the office. "download": a public file. */
  access: "on-request" | "download";
  href?: string;
};

export type Availability = {
  status: "available" | "few-left" | "sold-out";
  /** ISO date (YYYY-MM-DD) the society last confirmed this. Shown as "as of". */
  verifiedOn: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Slug of a Location. */
  location: string;
  summary: string;
  body: string[];
  plots: PlotOption[];
  /** Unset: "To be confirmed" on the page. */
  paymentPlan?: PaymentPlan;
  /** Unset: "To be confirmed" on the page. */
  titleStatus?: TitleStatus;
  /** Shown beside every price, e.g. that a demo price is a public-market example only. */
  priceNote?: string;
  /** Things on or near the site, e.g. "Water on site". */
  features: string[];
  /** Real coordinates only. Leave out for sample data, so no real place is implied. */
  coordinates?: { lat: number; lng: number };
  /** How to get there, in words. */
  directions: string;
  gallery: GalleryImage[];
  sample: boolean;
  // Redesign additions. Optional until the society supplies them; pages show a
  // Placeholder, never a guess, when one is missing.
  kind?: DevelopmentKind;
  videos?: VideoAsset[];
  amenities?: Amenity[];
  faqs?: Faq[];
  documents?: ProjectDocument[];
  availability?: Availability;
};

// Homepage photo slots. Each manifest is written by scripts/media/encode-image.mjs into
// public/media/home. Until the society uploads its photographs, scripts/media/placeholder-slots.mjs
// fills every slot with a labelled "Photo to come" image ("source": "sample"); the page marks
// those frames with data-placeholder. A real photograph replaces one file for file:
//   node scripts/media/encode-image.mjs <photo.jpg> <slot> --out public/media/home --source real --alt "..." --widths 2400,1600,800
import type { ImageAsset } from "@/content/listings/types";
import banner from "../../../public/media/home/banner.json";
import plotFrame from "../../../public/media/home/plot-frame.json";
import hero from "../../../public/media/home/hero.json";
import heroThumb1 from "../../../public/media/home/hero-thumb-1.json";
import heroThumb2 from "../../../public/media/home/hero-thumb-2.json";

const asset = (j: unknown) => j as ImageAsset;

export const homeMedia = {
  hero: asset(hero),
  heroThumb1: asset(heroThumb1),
  heroThumb2: asset(heroThumb2),
  banner: asset(banner),
  plotFrame: asset(plotFrame),
};

/** True while a slot still holds its "Photo to come" image. */
export const isPending = (img: ImageAsset) => img.source !== "real";

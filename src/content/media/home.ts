// Homepage photo slots. Each manifest is written by scripts/media/encode-image.mjs into
// public/media/home. Until the society uploads its photographs, scripts/media/placeholder-slots.mjs
// fills every slot with a labelled "Photo to come" image ("source": "sample"); the page marks
// those frames with data-placeholder. A real photograph replaces one file for file:
//   node scripts/media/encode-image.mjs <photo.jpg> <slot> --out public/media/home --source real --alt "..." --widths 2400,1600,800
import type { ImageAsset } from "@/content/listings/types";
import hero from "../../../public/media/home/hero.json";
import promise from "../../../public/media/home/promise.json";
import stepBeacons from "../../../public/media/home/step-beacons.json";
import stepMessage from "../../../public/media/home/step-message.json";
import stepPaperwork from "../../../public/media/home/step-paperwork.json";
import stepVisit from "../../../public/media/home/step-visit.json";

const asset = (j: unknown) => j as ImageAsset;

export const homeMedia = {
  hero: asset(hero),
  promise: asset(promise),
  stepMessage: asset(stepMessage),
  stepVisit: asset(stepVisit),
  stepBeacons: asset(stepBeacons),
  stepPaperwork: asset(stepPaperwork),
};

/** True while a slot still holds its "Photo to come" image. */
export const isPending = (img: ImageAsset) => img.source !== "real";

/** The WebP srcset of an asset, for places that need a bare <img> (the scroll moments). */
export const webpSrcSet = (img: ImageAsset) => img.sources?.find((s) => s.type === "image/webp")?.srcSet;

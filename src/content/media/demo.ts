// Demo media for the /design-system page only. Produced by scripts/media/encode.sh from an
// ffmpeg test pattern and the sample scene drawings: no footage or photos of any real place.
import type { ImageAsset, VideoAsset } from "@/content/listings/types";
import loop from "../../../public/media/test-loop.json";
import loopMobile from "../../../public/media/test-loop-mobile.json";
import scene2 from "../../../public/media/sample-scene-2.json";
import scene2Tall from "../../../public/media/sample-scene-2-tall.json";

const mobile = loopMobile as VideoAsset;

export const demoLoop: VideoAsset = {
  ...(loop as VideoAsset),
  mobile: { files: mobile.files, poster: mobile.poster },
};

export const demoClips: VideoAsset[] = [1, 2, 3, 4].map((n) => ({
  ...(loop as VideoAsset),
  title: `Test clip ${n}: colour pattern, no real footage`,
}));

/** The drawn sample scene, labelled as an illustration (which it is). */
export const demoIllustration: ImageAsset = {
  ...(scene2 as ImageAsset),
  alt: "Illustration: plots laid out on a hillside, drawn for design review",
  source: "illustration",
};

export const demoTall: ImageAsset = {
  ...(scene2Tall as ImageAsset),
  alt: "Sample illustration of a hillside",
};

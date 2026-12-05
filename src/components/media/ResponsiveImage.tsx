import type { ImageAsset } from "@/content/listings/types";

type Props = {
  image: ImageAsset;
  /** The `sizes` attribute: how wide the image is shown at each breakpoint. */
  sizes: string;
  /** Only for the page's largest above-the-fold image (the LCP element). */
  priority?: boolean;
  className?: string;
  /** Empty alt for decorative uses, e.g. a card cover next to the card's own heading. */
  decorative?: boolean;
};

/**
 * A <picture> over pre-encoded AVIF and WebP variants (scripts/media/encode.sh), with the
 * fallback file in <img>. Width and height are always set, so nothing shifts on load.
 * Static export: no runtime image optimiser.
 */
export function ResponsiveImage({ image, sizes, priority = false, className = "", decorative = false }: Props) {
  return (
    <picture className="contents">
      {image.sources?.map((s) => (
        <source key={s.type} type={s.type} srcSet={s.srcSet} sizes={sizes} />
      ))}
      <img
        src={image.src}
        alt={decorative ? "" : image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={className}
      />
    </picture>
  );
}

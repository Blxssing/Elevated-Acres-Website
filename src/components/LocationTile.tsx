import { ContourLines } from "@/components/content";
import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SampleBadge } from "@/components/Sample";
import type { ImageAsset } from "@/content/listings/types";

/**
 * A location in a grid: a tall picture with the name over a dark scrim. The whole tile is
 * one link. The scrim is forest-950 at 0 to 80%, so ivory text stays above 4.5:1.
 */
export function LocationTile({
  href,
  name,
  county,
  count,
  image,
  sample = false,
}: {
  href: string;
  name: string;
  county: string;
  /** Number of developments here, from the data; omitted when unknown. */
  count?: number;
  image?: ImageAsset;
  sample?: boolean;
}) {
  return (
    <a
      href={href}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-forest-800 text-ivory-50"
    >
      {!image && <ContourLines className="z-0" />}
      {image && (
        <ResponsiveImage
          image={image}
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 80vw"
          decorative
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quiet)] group-hover:scale-[1.04]"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/55 to-transparent" />
      <span className="absolute right-3 top-3 flex gap-2">
        {sample && <SampleBadge />}
        {image?.source === "illustration" && <IllustrationBadge />}
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
        <span>
          <span className="type-small block text-ivory-300">{county}</span>
          <span className="mt-1 block font-display text-[1.75rem] leading-tight">{name}</span>
          {count !== undefined && (
            <span className="type-small mt-1 block text-gold-400">
              {count} {count === 1 ? "development" : "developments"}
            </span>
          )}
        </span>
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ivory-50/40 transition-colors group-hover:bg-ivory-50 group-hover:text-forest-950">
          <Icon name="arrowRight" className="size-4" />
        </span>
      </span>
    </a>
  );
}

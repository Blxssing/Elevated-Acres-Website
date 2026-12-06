import { ContourLines } from "@/components/content";
import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SampleBadge } from "@/components/Sample";
import type { ImageAsset } from "@/content/listings/types";

/**
 * A location in a grid: a tall picture with a frosted panel along its foot (name, county, the
 * number of developments and a round arrow button). The whole tile is one link. The panel is
 * ivory at 94% over the picture, so charcoal text stays above 4.5:1 whatever is behind it.
 * Hover (pointer devices, `.ltile` in globals.css): the picture grows 3%, the arrow turns.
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
      className="ltile group relative block aspect-[4/5] overflow-hidden rounded-[20px] bg-forest-800 text-charcoal-900"
    >
      {!image && <ContourLines className="z-0" />}
      {image && (
        <ResponsiveImage
          image={image}
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 33vw, 70vw"
          decorative
          className="ltile__img absolute inset-0 size-full object-cover"
        />
      )}
      <span className="absolute left-3 top-3 flex gap-2">
        {sample && <SampleBadge />}
        {image?.source === "illustration" && <IllustrationBadge />}
      </span>
      <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[14px] bg-ivory-50/[0.94] p-4 shadow-[0_8px_24px_-12px_rgb(11_31_14/0.45)] backdrop-blur-md">
        <span className="min-w-0">
          <span className="block font-display text-[1.375rem] leading-tight font-medium">{name}</span>
          <span className="type-small mt-1 flex items-center gap-1.5 text-charcoal-500">
            <Icon name="pin" className="size-3.5 shrink-0 text-gold-500" />
            {county}
          </span>
          {count !== undefined && (
            <span className="type-small mt-0.5 block font-semibold text-forest-800">
              {count} {count === 1 ? "development" : "developments"}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="ltile__go inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50"
        >
          <Icon name="arrowRight" className="size-4" />
        </span>
      </span>
    </a>
  );
}

import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ParcelShape } from "@/components/ParcelShape";
import { SampleBadge } from "@/components/Sample";
import { developmentKindLabel, formatKES, fromPrice, plotSizeLabel, TBC, titleLabel } from "@/content/listings/format";
import type { Project } from "@/content/listings/types";

type Props = {
  project: Project;
  locationName: string;
  headingLevel?: "h2" | "h3";
};

/**
 * A development in a list, as a white card: the photograph inset in its own rounded frame, the
 * name and place, three facts in a row, then the price beside a round arrow button. The whole
 * card is one link to the development page.
 *
 * Hover (pointer devices only, `.pcard` in globals.css): the card lifts 4px while a shadow layer
 * fades in (opacity, not an animated box-shadow), the photograph grows 3% inside its frame and
 * the arrow button turns to point up and out. Press: the card settles to 98.5%.
 */
export function ProjectCard({ project: p, locationName, headingLevel: H = "h3" }: Props) {
  const cover = p.gallery[0];
  const sizes = p.plots.map((x) => plotSizeLabel[x.size]).join(", ");
  return (
    <article className="pcard group relative flex h-full flex-col rounded-[20px] bg-white p-2.5 ring-1 ring-ivory-200">
      <div className="pcard__photo relative aspect-[7/4] overflow-hidden rounded-[14px] bg-ivory-200">
        {cover ? (
          <ResponsiveImage
            image={cover}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 80vw"
            decorative
            className={`absolute inset-0 size-full object-cover ${cover.source === "sample" ? "object-bottom" : ""}`}
          />
        ) : (
          <ParcelShape />
        )}
        <span className="absolute right-3 top-3 flex gap-2">
          {p.sample && <SampleBadge />}
          {cover?.source === "illustration" && <IllustrationBadge />}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4 sm:px-3">
        <H className="font-display text-[1.5rem] leading-tight font-medium text-charcoal-900">
          <a
            href={`/projects/${p.slug}`}
            className="after:absolute after:inset-0 after:rounded-[20px] focus-visible:outline-none"
          >
            {p.name}
          </a>
        </H>
        <p className="type-small mt-1.5 flex items-center gap-1.5 text-charcoal-500">
          <Icon name="pin" className="size-3.5 shrink-0 text-gold-500" />
          {locationName}
          {p.kind && (
            <>
              <span aria-hidden="true" className="px-1 text-ivory-300">
                ·
              </span>
              {developmentKindLabel[p.kind]}
            </>
          )}
        </p>
        <p className="pcard__summary type-small mt-3 line-clamp-2 text-charcoal-700">{p.summary}</p>

        <dl className="mt-4 grid grid-cols-2 rounded-[12px] sm:grid-cols-3 sm:divide-x sm:divide-ivory-200 bg-ivory-50 py-2.5 text-center">
          <div className="col-span-2 mb-2 border-b border-ivory-200 px-2 pb-2 sm:col-span-1 sm:mb-0 sm:border-b-0 sm:pb-0">
            <dt className="text-[0.75rem] leading-tight text-charcoal-500">Sizes</dt>
            <dd className="mt-1 text-[0.875rem] leading-tight font-semibold text-forest-900">{sizes}</dd>
          </div>
          <div className="border-r border-ivory-200 px-2 sm:border-r-0">
            <dt className="text-[0.75rem] leading-tight text-charcoal-500">Title</dt>
            <dd className="mt-1 text-[0.875rem] leading-tight font-semibold text-forest-900">
              {titleLabel(p)}
            </dd>
          </div>
          <div className="px-2">
            <dt className="text-[0.75rem] leading-tight text-charcoal-500">Pay over</dt>
            <dd className="mt-1 text-[0.875rem] leading-tight font-semibold text-forest-900">
              {p.paymentPlan ? `${p.paymentPlan.maxMonths} months` : TBC}
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-4 pt-3.5">
          <p className="leading-tight">
            <span className="block text-[0.75rem] text-charcoal-500">{p.priceNote ? "Demo reference price" : "From"}</span>
            <span className="mt-0.5 block text-[1.375rem] font-semibold tabular-nums text-charcoal-900">
              {formatKES(fromPrice(p))}
            </span>
          </p>
          <span
            aria-hidden="true"
            className="pcard__go inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50"
          >
            <Icon name="arrowRight" className="size-[18px]" />
          </span>
        </div>
      </div>
    </article>
  );
}

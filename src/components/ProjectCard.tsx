import { Icon } from "@/components/Icon";
import { IllustrationBadge } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { ParcelShape } from "@/components/ParcelShape";
import { SampleBadge } from "@/components/Sample";
import { developmentKindLabel, formatKES, fromPrice, plotSizeLabel, titleStatusLabel } from "@/content/listings/format";
import type { Project } from "@/content/listings/types";

type Props = {
  project: Project;
  locationName: string;
  headingLevel?: "h2" | "h3";
};

/** A development in a list. The whole card is one link to the development page. */
export function ProjectCard({ project: p, locationName, headingLevel: H = "h3" }: Props) {
  const cover = p.gallery[0];
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] bg-ivory-200">
        {cover ? (
          <ResponsiveImage
            image={cover}
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 33vw, 84vw"
            decorative
            className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-[var(--ease-out-quiet)] group-hover:scale-[1.04]"
          />
        ) : (
          <ParcelShape />
        )}
        <span className="absolute right-3 top-3 flex gap-2">
          {p.sample && <SampleBadge />}
          {cover?.source === "illustration" && <IllustrationBadge />}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <H className="type-h3">
          <a href={`/projects/${p.slug}`} className="after:absolute after:inset-0">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 ease-[var(--ease-out-quiet)] group-hover:bg-[length:100%_1px]">
              {p.name}
            </span>
          </a>
        </H>
        <p className="type-small mt-2 flex items-center gap-1.5 text-charcoal-500">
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
        <dl className="type-small mt-4 grid grid-cols-3 gap-4 border-t border-ivory-200 pt-4">
          <div>
            <dt className="text-charcoal-500">From</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{formatKES(fromPrice(p))}</dd>
          </div>
          <div>
            <dt className="text-charcoal-500">Sizes</dt>
            <dd className="mt-0.5">{p.plots.map((x) => plotSizeLabel[x.size]).join(", ")}</dd>
          </div>
          <div>
            <dt className="text-charcoal-500">Title</dt>
            <dd className="mt-0.5">{titleStatusLabel[p.titleStatus]}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}

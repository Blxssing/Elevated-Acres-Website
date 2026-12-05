import { Icon } from "@/components/Icon";
import { ParcelShape } from "@/components/ParcelShape";
import { SampleBadge } from "@/components/Sample";
import { formatKES, fromPrice, plotSizeLabel, titleStatusLabel } from "@/content/listings/format";
import type { Project } from "@/content/listings/types";

type Props = { project: Project; locationName: string; headingLevel?: "h2" | "h3" };

/** A project in a list. The whole card is one link to the project page. */
export function ProjectCard({ project: p, locationName, headingLevel: H = "h3" }: Props) {
  const cover = p.gallery[0];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-plot)] border border-line bg-white transition-shadow duration-150 focus-within:shadow-[0_12px_32px_-14px_rgba(14,42,5,0.45)] hover:shadow-[0_12px_32px_-14px_rgba(14,42,5,0.45)]">
      <div className="relative aspect-[3/2] bg-mist">
        {cover ? (
          // Plain img: pre-sized files, static export.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.src}
            alt=""
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <ParcelShape />
        )}
        {p.sample && <SampleBadge className="absolute left-3 top-3" />}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="flex items-center gap-1.5 text-[0.9375rem] text-muted">
          <Icon name="pin" className="size-4 shrink-0 text-brand-green" />
          {locationName}
        </p>
        <H className="type-h3 text-ink">
          <a href={`/projects/${p.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-green">
            {p.name}
          </a>
        </H>
        <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-[0.9375rem]">
          <dt className="text-muted">From</dt>
          <dd className="font-semibold text-ink">{formatKES(fromPrice(p))}</dd>
          <dt className="text-muted">Sizes</dt>
          <dd>{p.plots.map((x) => plotSizeLabel[x.size]).join(", ")}</dd>
          <dt className="text-muted">Title</dt>
          <dd>{titleStatusLabel[p.titleStatus]}</dd>
        </dl>
        <p className="mt-auto flex items-center gap-1.5 pt-2 font-display text-[1.125rem] font-semibold text-brand-green">
          View project
          <Icon name="arrowRight" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </p>
      </div>
    </article>
  );
}

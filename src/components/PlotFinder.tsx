"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { ProjectCard } from "@/components/ProjectCard";
import { formatKES, plotSizeLabel, plotSizeOrder } from "@/content/listings/format";
import type { Location, PlotSize, Project } from "@/content/listings/types";
import { whatsappLink } from "@/content/site";

export type Filters = { location: string; size: string; budget: string };

const BUDGETS = [500_000, 1_000_000, 2_000_000];
const EMPTY: Filters = { location: "", size: "", budget: "" };

type Props = { projects: Project[]; locations: Location[]; initial?: Filters };

export function matches(p: Project, f: Filters) {
  if (f.location && p.location !== f.location) return false;
  const budget = Number(f.budget) || Infinity;
  return p.plots.some((x) => (!f.size || x.size === f.size) && x.cashPrice <= budget);
}

/**
 * Filters for the listing page. It is a plain GET form, so it works without JavaScript
 * (the page then reads the query on load); with JavaScript it filters as you choose and
 * keeps the URL in step, so a filtered list can be shared.
 */
export function PlotFinder({ projects, locations, initial = EMPTY }: Props) {
  const [f, setF] = useState<Filters>(initial);
  const resultsRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const shown = projects.filter((p) => matches(p, f));
  const locName = (slug: string) => locations.find((l) => l.slug === slug)?.name ?? slug;
  const active = f.location || f.size || f.budget;

  function update(next: Filters) {
    setF(next);
    const q = new URLSearchParams(Object.entries(next).filter(([, v]) => v));
    const url = q.size ? `?${q}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    resultsRef.current?.focus();
    resultsRef.current?.scrollIntoView({ block: "start" });
  }

  const field = "flex flex-col gap-1.5";
  const select =
    "min-h-12 w-full appearance-none rounded-[var(--radius-input)] border border-[#a9b99d] bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22><path fill=%22none%22 stroke=%22%231c6605%22 stroke-width=%222.5%22 d=%22m6 9l6 6l6-6%22/></svg>')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat py-2 pl-3 pr-10 text-ink";

  return (
    <>
      <form
        action="/plots-for-sale"
        method="get"
        onSubmit={onSubmit}
        aria-label="Filter plots"
        className="grid gap-4 rounded-[var(--radius-panel)] border border-line bg-white p-5 shadow-[0_16px_40px_-24px_rgba(14,42,5,0.5)] sm:grid-cols-2 sm:p-6 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
      >
        <div className={field}>
          <label htmlFor={`${id}-loc`} className="font-semibold">
            Location
          </label>
          <select
            id={`${id}-loc`}
            name="location"
            value={f.location}
            onChange={(e) => update({ ...f, location: e.target.value })}
            className={select}
          >
            <option value="">All locations</option>
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
                {l.sample ? " (demo)" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className={field}>
          <label htmlFor={`${id}-size`} className="font-semibold">
            Plot size
          </label>
          <select
            id={`${id}-size`}
            name="size"
            value={f.size}
            onChange={(e) => update({ ...f, size: e.target.value })}
            className={select}
          >
            <option value="">Any size</option>
            {plotSizeOrder.map((s: PlotSize) => (
              <option key={s} value={s}>
                {plotSizeLabel[s]}
              </option>
            ))}
          </select>
        </div>
        <div className={field}>
          <label htmlFor={`${id}-budget`} className="font-semibold">
            Budget (cash price)
          </label>
          <select
            id={`${id}-budget`}
            name="budget"
            value={f.budget}
            onChange={(e) => update({ ...f, budget: e.target.value })}
            className={select}
          >
            <option value="">Any budget</option>
            {BUDGETS.map((b) => (
              <option key={b} value={String(b)}>
                Up to {formatKES(b)}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="min-h-12 rounded-[var(--radius-control)] bg-brand-green px-6 text-[0.9375rem] font-semibold tracking-[0.02em] text-white hover:bg-forest-800 sm:col-span-2 lg:col-span-1"
        >
          Show plots
        </button>
      </form>

      <div ref={resultsRef} tabIndex={-1} className="mt-8 scroll-mt-24 outline-none">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p role="status" className="text-muted">
            Showing <strong className="text-ink">{shown.length}</strong> of {projects.length} projects
          </p>
          {active && (
            <button
              type="button"
              onClick={() => update(EMPTY)}
              className="inline-flex min-h-11 items-center font-semibold text-charcoal-900 link-quiet"
            >
              Clear filters
            </button>
          )}
        </div>

        {shown.length > 0 ? (
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} locationName={locName(p.location)} headingLevel="h2" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 rounded-[var(--radius-plot)] border-2 border-dashed border-line p-6 sm:p-8">
            <p className="font-display text-[1.5rem]">No plots match those filters</p>
            <p className="mt-2 max-w-[52ch] text-muted">
              Try a different size or budget, or tell us what you are looking for and we will let you know when
              something comes up.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={whatsappLink("Hello Elevated Acres, I am looking for a plot. Please tell me what you have.")}
                icon="whatsapp"
                external
              >
                Ask on WhatsApp
              </ButtonLink>
              <button
                type="button"
                onClick={() => update(EMPTY)}
                className="min-h-12 rounded-[var(--radius-control)] border border-charcoal-900/80 px-5 text-[0.9375rem] font-semibold tracking-[0.02em] text-charcoal-900 hover:bg-charcoal-900 hover:text-ivory-50"
              >
                Clear filters
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/** Reads the filters from the URL. Render inside <Suspense> with <PlotFinder /> as the fallback. */
export function PlotFinderFromUrl(props: Omit<Props, "initial">) {
  const q = useSearchParams();
  // Ignore values that match no option, so a mistyped link shows everything instead of nothing.
  const pick = (key: string, allowed: string[]) => {
    const v = q.get(key) ?? "";
    return allowed.includes(v) ? v : "";
  };
  const initial: Filters = {
    location: pick("location", props.locations.map((l) => l.slug)),
    size: pick("size", plotSizeOrder),
    budget: pick("budget", BUDGETS.map(String)),
  };
  return <PlotFinder {...props} initial={initial} />;
}

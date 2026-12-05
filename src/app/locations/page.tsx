import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SampleBadge, SampleBanner } from "@/components/Sample";
import { formatKES, fromPrice, getLocations, getProjects } from "@/content/listings";

export const metadata: Metadata = {
  title: "Locations",
  description: "The areas where Elevated Acres Housing Co-op Society sells plots, with the projects in each.",
  alternates: { canonical: "/locations" },
};

export default async function LocationsPage() {
  const [locations, projects] = await Promise.all([getLocations(), getProjects()]);
  return (
    <PageShell>
      {locations.some((l) => l.sample) && (
        <SampleBanner>These locations are fictional sample data. The society&rsquo;s real locations will replace them.</SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Locations" }]}
        title="Locations"
        lead="Where we sell land. Choose an area to see its projects."
      />
      <section aria-label="All locations" className="bg-mist">
        <ul className="mx-auto grid max-w-6xl gap-5 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:py-16">
          {locations.map((l) => {
            const inLoc = projects.filter((p) => p.location === l.slug);
            const from = inLoc.length ? Math.min(...inLoc.map(fromPrice)) : null;
            return (
              <li key={l.slug} className="group relative flex flex-col gap-3 rounded-[var(--radius-plot)] border border-line bg-white p-5 hover:shadow-[0_12px_32px_-14px_rgba(14,42,5,0.45)]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[0.9375rem] text-muted">{l.county}</p>
                  {l.sample && <SampleBadge />}
                </div>
                <h2 className="type-h3">
                  <a href={`/locations/${l.slug}`} className="after:absolute after:inset-0 group-hover:text-brand-green">
                    {l.name}
                  </a>
                </h2>
                <p className="text-muted">{l.summary}</p>
                <p className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-[0.9375rem]">
                  <span>
                    {inLoc.length} {inLoc.length === 1 ? "project" : "projects"}
                    {from !== null && <> · from {formatKES(from)}</>}
                  </span>
                  <Icon name="arrowRight" className="size-5 text-brand-green" />
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </PageShell>
  );
}

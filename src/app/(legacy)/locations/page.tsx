import type { Metadata } from "next";
import { ComingSoon } from "@/components/ComingSoon";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SampleBadge, SampleBanner } from "@/components/Sample";
import { formatKES, fromPrice, getLocations, getProjects } from "@/content/listings";
import { pageJsonLd } from "@/content/seo";

const jsonLd = pageJsonLd({
  path: "/locations",
  title: "Locations | Elevated Acres",
  description: "The areas where Elevated Acres Housing Co-op Society sells plots, with the projects in each.",
  crumbs: [{ name: "Home", path: "/" }, { name: "Locations", path: "/locations" }],
});

export const metadata: Metadata = {
  title: "Locations",
  description: "The areas where Elevated Acres Housing Co-op Society sells plots, with the projects in each.",
  alternates: { canonical: "/locations" },
};

export default async function LocationsPage() {
  const [locations, projects] = await Promise.all([getLocations(), getProjects()]);
  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      {locations.some((l) => l.sample) && (
        <SampleBanner>Demo locations, on preview deployments only. The society&rsquo;s real locations will replace them.</SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Locations" }]}
        title="Locations"
        lead="Where we sell land. Choose an area to see its projects."
      />
      {locations.length === 0 && (
        <section aria-label="Coming soon" className="bg-mist">
          <div className="container-page py-12 lg:py-16">
            <ComingSoon what="Locations" />
          </div>
        </section>
      )}
      <section aria-label="All locations" className="bg-mist" hidden={locations.length === 0}>
        <ul className="container-page grid gap-5 py-12 sm:grid-cols-2 lg:grid-cols-3 lg:py-16">
          {locations.map((l) => {
            const inLoc = projects.filter((p) => p.location === l.slug);
            const from = inLoc.length ? Math.min(...inLoc.map(fromPrice)) : null;
            return (
              <li key={l.slug} className="group relative flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-white p-5 lg:p-6 hover:shadow-[0_12px_32px_-14px_rgba(14,42,5,0.45)]">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <p className="text-[0.9375rem] text-muted">{l.county}</p>
                  {l.sample && <SampleBadge />}
                </div>
                <h2 className="type-h3">
                  <a href={`/locations/${l.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-gold-500 group-hover:underline-offset-4">
                    {l.name}
                  </a>
                </h2>
                <p className="text-muted">{l.summary}</p>
                <p className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-[0.9375rem]">
                  <span>
                    {inLoc.length} {inLoc.length === 1 ? "project" : "projects"}
                    {from !== null && <> · from {formatKES(from)}</>}
                  </span>
                  <Icon name="arrowRight" className="size-5 text-gold-700" />
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </PageShell>
  );
}

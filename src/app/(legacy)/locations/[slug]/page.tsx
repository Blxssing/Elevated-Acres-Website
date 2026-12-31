import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { COMING_SOON_SLUG, ComingSoon } from "@/components/ComingSoon";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { SampleBadge, SampleBanner } from "@/components/Sample";
import { getLocation, getLocations, getProjectsIn } from "@/content/listings";
import { whatsappLink } from "@/content/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = (await getLocations()).map((l) => ({ slug: l.slug }));
  return all.length ? all : [{ slug: COMING_SOON_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const slug = (await params).slug;
  if (slug === COMING_SOON_SLUG) return { title: "Locations coming soon", robots: { index: false, follow: false } };
  const l = await getLocation(slug);
  if (!l) return {};
  return {
    title: `Plots for sale in ${l.name}${l.sample ? " (demo)" : ""}`,
    description: l.summary,
    alternates: { canonical: `/locations/${l.slug}` },
  };
}

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params;
  if (slug === COMING_SOON_SLUG) return <ComingSoonPage />;
  const l = await getLocation(slug);
  if (!l) notFound();
  const projects = await getProjectsIn(l.slug);
  const message = `Hello Elevated Acres, I would like to ask about plots in ${l.name}.`;

  return (
    <PageShell whatsappMessage={message}>
      {l.sample && (
        <SampleBanner>{l.name} is a demo location page, on preview deployments only, there to show how location pages will look. Details are to be confirmed by the society.</SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { href: "/locations", label: "Locations" }, { label: l.name }]}
        title={<>Plots for sale in {l.name}</>}
        lead={l.summary}
      >
        <p className="mt-4 flex items-center gap-3 text-charcoal-700">
          {l.county}
          {l.sample && <SampleBadge />}
        </p>
      </PageHero>

      <section aria-labelledby="projects-title" className="bg-mist">
        <div className="container-page py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="projects-title" className="type-h2">
              Projects in {l.name}
            </h2>
            <a href={`/plots-for-sale?location=${l.slug}`} className="inline-flex min-h-12 items-center font-semibold text-charcoal-900 link-quiet">
              Filter by size and budget
            </a>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} locationName={l.name} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="about-title" className="bg-white">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-12 lg:py-16">
          <h2 id="about-title" className="type-h2 lg:col-span-4">
            About {l.name}
          </h2>
          <div className="space-y-4 lg:col-span-8">
            {l.body.map((para) => (
              <p key={para} className="max-w-[65ch]">
                {para}
              </p>
            ))}
            <div className="pt-2">
              <ButtonLink href={whatsappLink(message)} icon="whatsapp" external>
                Ask about {l.name}
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function ComingSoonPage() {
  return (
    <PageShell>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/locations", label: "Locations" }, { label: "Coming soon" }]} title="Locations coming soon" />
      <section aria-label="Coming soon" className="bg-mist">
        <div className="container-page py-12 lg:py-16">
          <ComingSoon what="Locations" />
        </div>
      </section>
    </PageShell>
  );
}

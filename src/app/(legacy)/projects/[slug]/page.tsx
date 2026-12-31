import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/Button";
import { COMING_SOON_SLUG, ComingSoon } from "@/components/ComingSoon";
import { Gallery } from "@/components/Gallery";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectMap } from "@/components/ProjectMap";
import { SampleBadge, SampleBanner } from "@/components/Sample";
import { SiteVisitRequest } from "@/components/SiteVisitRequest";
import {
  formatKES,
  fromPrice,
  getLocation,
  getProject,
  getProjects,
  getProjectsIn,
  plotSizeLabel,
  titleLabel,
  TBC,
} from "@/content/listings";
import { whatsappLink } from "@/content/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  const all = (await getProjects()).map((p) => ({ slug: p.slug }));
  return all.length ? all : [{ slug: COMING_SOON_SLUG }];
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const slug = (await params).slug;
  if (slug === COMING_SOON_SLUG) return { title: "Plots coming soon", robots: { index: false, follow: false } };
  const p = await getProject(slug);
  if (!p) return {};
  const l = await getLocation(p.location);
  return {
    title: `${p.name}${p.sample ? " (demo listing)" : ""}, ${l?.name ?? ""}`,
    description: `${p.summary} From ${formatKES(fromPrice(p))}. ${titleLabel(p)}.`,
    alternates: { canonical: `/projects/${p.slug}` },
  };
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-title`} className="type-h2">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (slug === COMING_SOON_SLUG) return <ComingSoonPage />;
  const p = await getProject(slug);
  if (!p) notFound();
  const l = await getLocation(p.location);
  const locName = l?.name ?? p.location;
  const others = (await getProjectsIn(p.location)).filter((x) => x.slug !== p.slug);
  const ask = `Hello Elevated Acres, I would like to ask about ${p.name}${p.sample ? " (demo listing)" : ""}.`;

  return (
    <PageShell whatsappMessage={ask}>
      {p.sample && (
        <SampleBanner>
          {p.name} is a demo listing, not Elevated Acres inventory. {p.priceNote} Title, payment terms, availability
          and access are to be confirmed.
        </SampleBanner>
      )}

      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/plots-for-sale", label: "Plots for sale" },
          { href: `/locations/${p.location}`, label: locName },
          { label: p.name },
        ]}
        title={p.name}
        lead={p.summary}
      >
        <ul className="mt-6 flex flex-wrap gap-2 text-[0.9375rem]">
          {p.sample && (
            <li>
              <SampleBadge />
            </li>
          )}
          <li className="flex items-center gap-1.5 rounded-[var(--radius-control)] bg-white px-3 py-1">
            <Icon name="pin" className="size-4 text-gold-700" /> {locName}
          </li>
          <li className="flex items-center gap-1.5 rounded-[var(--radius-control)] bg-white px-3 py-1">
            <Icon name="fileCheck" className="size-4 text-gold-700" /> Title: {titleLabel(p)}
          </li>
          <li className="flex items-center gap-1.5 rounded-[var(--radius-control)] bg-white px-3 py-1">
            <Icon name="ruler" className="size-4 text-gold-700" /> {p.plots.map((x) => plotSizeLabel[x.size]).join(", ")}
          </li>
        </ul>
        <p className="mt-6 font-display text-[1.75rem] leading-none">
          <span className="text-gold-700">From </span>
          {formatKES(fromPrice(p))}
        </p>
        {p.priceNote && <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-charcoal-700">{p.priceNote}</p>}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappLink(ask)} icon="whatsapp" external>
            Ask about {p.name}
          </ButtonLink>
          <ButtonLink href="#site-visit" variant="secondary" icon="calendar">
            Request a site visit
          </ButtonLink>
        </div>
      </PageHero>

      <div className="container-page grid gap-x-12 py-12 lg:grid-cols-12 lg:py-16">
        <div className="min-w-0 lg:col-span-8">
          <Block id="prices" title="Prices and plot sizes">
            <div className="overflow-x-auto rounded-[var(--radius-plot)] border border-line">
              <table className="w-full min-w-[34rem] text-left tabular-nums">
                <caption className="sr-only">Plot sizes and prices for {p.name}</caption>
                <thead className="bg-mist text-[0.9375rem] text-muted">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Plot size</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Cash price</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Instalment price</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Available</th>
                  </tr>
                </thead>
                <tbody>
                  {p.plots.map((x) => (
                    <tr key={x.size} className="border-t border-line">
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {plotSizeLabel[x.size]}
                        <span className="block text-[0.9375rem] font-normal text-muted">{x.dimensions}</span>
                      </th>
                      <td className="px-4 py-3">{formatKES(x.cashPrice)}</td>
                      <td className="px-4 py-3">{x.instalmentPrice ? formatKES(x.instalmentPrice) : TBC}</td>
                      <td className="px-4 py-3">{x.available === undefined ? TBC : `${x.available} plots`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>

          <Block id="payment-plan" title="Payment plan">
            <dl className="grid gap-px overflow-hidden rounded-[var(--radius-plot)] border border-line bg-line sm:grid-cols-3">
              {[
                ["Smallest deposit", p.paymentPlan ? formatKES(p.paymentPlan.minDeposit) : TBC],
                ["Longest period", p.paymentPlan ? `${p.paymentPlan.maxMonths} months` : TBC],
                ["How it works", p.paymentPlan?.summary ?? TBC],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-4">
                  <dt className="text-[0.9375rem] text-muted">{k}</dt>
                  <dd className="mt-1 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 max-w-[65ch] text-muted">
              Paying in full costs the cash price. Paying in instalments costs the instalment price, spread over the
              plan.
            </p>
          </Block>

          <Block id="title" title="Title status">
            <p className="flex items-center gap-3 font-display text-[1.5rem]">
              <Icon name="fileCheck" className="size-6 text-gold-700" />
              {titleLabel(p)}
            </p>
            <p className="mt-3 max-w-[65ch] text-muted">
              Before you pay, ask to see the title documents and carry out an official search on the land. We will
              share what you need for the search.
            </p>
          </Block>

          <Block id="about" title="About this project">
            <div className="space-y-4">
              {p.body.map((para) => (
                <p key={para} className="max-w-[65ch]">{para}</p>
              ))}
            </div>
            {p.features.length === 0 && <p className="mt-6 text-muted">Amenities and access: {TBC.toLowerCase()}.</p>}
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full border-2 border-green-deep bg-gold-light" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="gallery" title="Gallery">
            <Gallery images={p.gallery} />
          </Block>

          <Block id="map" title="Location and directions">
            <ProjectMap project={p} />
          </Block>
        </div>

        <aside className="hidden lg:col-span-4 lg:block" aria-label="Quick actions">
          <div className="sticky top-28 rounded-[var(--radius-panel)] border border-line bg-white p-6">
            <div className="flex items-center justify-between gap-2">
              <p className="text-muted">From</p>
              {p.sample && <SampleBadge />}
            </div>
            <p className="font-display text-[2.25rem] leading-none">{formatKES(fromPrice(p))}</p>
            <p className="mt-2 text-[0.9375rem] text-muted">
              {p.paymentPlan
                ? `Deposit from ${formatKES(p.paymentPlan.minDeposit)}, up to ${p.paymentPlan.maxMonths} months`
                : `Payment terms: ${TBC.toLowerCase()}`}
            </p>
            {p.priceNote && <p className="mt-2 text-[0.8125rem] text-muted">{p.priceNote}</p>}
            <nav aria-label="On this page" className="mt-5 border-t border-line pt-4">
              <ul className="space-y-1 text-[0.9375rem]">
                {[
                  ["#prices", "Prices and plot sizes"],
                  ["#payment-plan", "Payment plan"],
                  ["#title", "Title status"],
                  ["#gallery", "Gallery"],
                  ["#map", "Location"],
                  ["#site-visit", "Site visit"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className="inline-flex min-h-9 items-center text-charcoal-900 link-quiet">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ButtonLink href={whatsappLink(ask)} icon="whatsapp" external className="mt-5 w-full">
              Ask on WhatsApp
            </ButtonLink>
          </div>
        </aside>
      </div>

      <section id="site-visit" aria-labelledby="visit-title" className="scroll-mt-20 bg-white">
        <div className="container-page grid gap-8 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-5">
            <h2 id="visit-title" className="type-h2">
              Request a site visit
            </h2>
            <p className="mt-3 max-w-[45ch] text-muted">
              See the plot and its beacons before you decide. Tell us when suits you and how many people are coming.
            </p>
          </div>
          <div className="lg:col-span-7">
            <SiteVisitRequest projectName={p.name} />
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more-title" className="border-t border-line bg-mist">
          <div className="container-page py-12 lg:py-16">
            <h2 id="more-title" className="type-h2">
              More in {locName}
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <ProjectCard project={o} locationName={locName} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </PageShell>
  );
}

function ComingSoonPage() {
  return (
    <PageShell>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { href: "/plots-for-sale", label: "Plots for sale" }, { label: "Coming soon" }]} title="Plots coming soon" />
      <section aria-label="Coming soon" className="bg-mist">
        <div className="container-page py-12 lg:py-16">
          <ComingSoon what="Plots" />
        </div>
      </section>
    </PageShell>
  );
}

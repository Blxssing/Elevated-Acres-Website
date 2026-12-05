import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { FaqList } from "@/components/content";
import { HomeMotion, motionHeadScript } from "@/components/HomeMotion";
import { Icon } from "@/components/Icon";
import { LocationTile } from "@/components/LocationTile";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { Placeholder, PlaceholderNote } from "@/components/Placeholder";
import { ProjectCard } from "@/components/ProjectCard";
import { SampleBadge } from "@/components/Sample";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getLocations, getProjects } from "@/content/listings";
import type { Faq, ImageAsset } from "@/content/listings/types";
import { homeMedia, isPending, webpSrcSet } from "@/content/media/home";
import { site, whatsappLink } from "@/content/site";
import "./home.css";

/*
  Homepage, redesign Phase 2 (plan: docs/redesign/phase-2-homepage-plan.md).
  design-taste-frontend deal: kind product; hero product; moments pinned-chapters (#how-it-works)
  and word-highlight (#promise); footer footer-columns; close close-word; rhythm dark-band;
  buttons solid. Palette and type are the approved Phase 1 system, not dealt (see
  .taste-skill/waivers.json). Facts come only from src/content/site.ts; listings are SAMPLE data.
*/

const visitMessage = "Hello Elevated Acres, I would like to book a site visit.";

const steps: { title: string; body: string; image: ImageAsset }[] = [
  {
    title: "Message us on WhatsApp",
    body: "Tell us the area you want and your budget, and we suggest the plots that fit.",
    image: homeMedia.stepMessage,
  },
  {
    title: "Visit the land",
    body: "We take you to the plot on a day that suits you, so you see the land before you decide.",
    image: homeMedia.stepVisit,
  },
  {
    title: "See the beacons",
    body: "Check the plot's corners and its size on the ground, with the survey plan in hand.",
    image: homeMedia.stepBeacons,
  },
  {
    title: "Agree and sign",
    body: "Settle the price and payment in writing, then follow the title process with the society.",
    image: homeMedia.stepPaperwork,
  },
];

const faqs: Faq[] = [
  {
    question: "How do I book a site visit?",
    answer: `Send us a WhatsApp message on ${site.whatsapp.display} with the development you want to see and a day that suits you. We reply to confirm the time and where to meet.`,
  },
  {
    question: "Where is your office?",
    answer: `${site.office.building}, ${site.office.unit}. You are welcome to visit before or after seeing the land.`,
  },
  {
    question: "Which land do you sell?",
    answer:
      "Only plots in developments the society owns, manages or is officially authorised to market. We do not list land for other sellers.",
  },
  {
    question: "Are the developments on this site real?",
    answer:
      "Not yet. The developments shown are samples that show how listings will look. The society's own developments, prices and title details will replace them.",
  },
  {
    question: "Can I pay in instalments?",
    answer:
      "The society is confirming its payment terms, and they will be listed here. Until then, ask on WhatsApp about the terms for a particular development.",
  },
];

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  slogan: site.tagline,
  telephone: site.whatsapp.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.office.building}, ${site.office.unit}`,
    addressCountry: "KE",
  },
};

/** "Photo to come" frames carry data-placeholder until a real photograph is encoded. */
const pending = (img: ImageAsset) => (isPending(img) ? { "data-placeholder": "" } : {});

function SampleNote({ children }: { children: React.ReactNode }) {
  return (
    <p
      data-sample=""
      className="flex items-start gap-3 rounded-sm border border-brand-maroon/40 bg-[#fbeceb] px-4 py-3 text-[0.9375rem] leading-snug text-brand-maroon"
    >
      <SampleBadge className="mt-px shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export default async function Home() {
  const [projects, locations] = await Promise.all([getProjects(), getLocations()]);
  const featured = projects.slice(0, 3);
  const locName = (slug: string) => locations.find((l) => l.slug === slug)?.name ?? slug;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: motionHeadScript }} />
      <link rel="stylesheet" href="/assets/motion/motion.css" precedence="default" />
      <SiteHeader skipTo="#main" />

      <main id="main" className="screens">
        {/* 1. Hero (product): the head row, then the land to the fold */}
        <section id="top" className="hero bg-ivory-50" data-enter aria-labelledby="hero-h">
          <div className="wrap container-page">
            <div className="hero-text">
              <div className="hero__head">
                <h1 id="hero-h" className="type-h1 max-w-[14ch] lg:max-w-none">
                  Plots for sale in Kenya. See them first.
                </h1>
                <p className="hero__lead type-lead max-w-[44ch] text-charcoal-700">
                  We sell plots in developments we own, manage or are authorised to market. Book a site visit and walk
                  the land with us before you decide.
                </p>
                <div className="hero__actions flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={whatsappLink(visitMessage)} icon="whatsapp" external>
                    Book a site visit
                  </ButtonLink>
                  <ButtonLink href="/plots-for-sale" variant="secondary">
                    See plots for sale
                  </ButtonLink>
                </div>
                <p className="hero__fact type-small flex flex-wrap gap-x-4 gap-y-1 text-charcoal-700">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="whatsapp" className="size-4 text-brand-green" />
                    {site.whatsapp.display}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="pin" className="size-4 text-gold-500" />
                    {site.office.building}, {site.office.unit}
                  </span>
                </p>
              </div>
              <div className="hero__stage" {...pending(homeMedia.hero)}>
                <ResponsiveImage
                  image={homeMedia.hero}
                  sizes="(min-width: 1280px) 1216px, (min-width: 1024px) 100vw, 170vw"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Current developments (sample data) */}
        <section id="developments" className="bg-ivory-50" aria-labelledby="developments-h">
          <div className="wrap container-page">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-6">
                <h2 id="developments-h" className="type-h2">
                  Plots in current developments
                </h2>
                <Link
                  href="/plots-for-sale"
                  className="mt-3 inline-flex min-h-12 items-center gap-1.5 font-semibold text-charcoal-900 link-quiet"
                >
                  See all plots for sale <Icon name="arrowRight" className="size-5" />
                </Link>
              </div>
              {featured.some((p) => p.sample) && (
                <div className="lg:col-span-6">
                  <SampleNote>
                    These developments are fictional samples that show how listings will look. The society&rsquo;s own
                    will replace them.
                  </SampleNote>
                </div>
              )}
            </div>
            <ul className="-mx-5 mt-8 flex gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-10 lg:grid-cols-3">
              {featured.map((p) => (
                <li key={p.slug} className="card w-[84%] shrink-0 sm:w-auto">
                  <ProjectCard project={p} locationName={locName(p.location)} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. Locations (sample data) */}
        <section id="locations" className="bg-ivory-100" aria-labelledby="locations-h">
          <div className="wrap container-page">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-6">
                <h2 id="locations-h" className="type-h2">
                  Where our land is
                </h2>
                <Link
                  href="/locations"
                  className="mt-3 inline-flex min-h-12 items-center gap-1.5 font-semibold text-charcoal-900 link-quiet"
                >
                  All locations <Icon name="arrowRight" className="size-5" />
                </Link>
              </div>
              {locations.some((l) => l.sample) && (
                <div className="lg:col-span-6">
                  <SampleNote>These locations are samples. The society&rsquo;s own will replace them.</SampleNote>
                </div>
              )}
            </div>
            <ul className="-mx-5 mt-8 flex gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-10">
              {locations.slice(0, 3).map((l) => (
                <li key={l.slug} className="w-[70%] shrink-0 sm:w-auto">
                  <LocationTile
                    href={`/locations/${l.slug}`}
                    name={l.name}
                    county={l.county}
                    count={projects.filter((x) => x.location === l.slug).length}
                    sample={l.sample}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. How buying works: pinned-chapters (two screens live; static rows at rest) */}
        <section
          id="how-it-works"
          className="bg-ivory-50"
          style={{ "--h": 2 } as React.CSSProperties}
          data-moment="pinned-chapters"
          aria-labelledby="how-h"
        >
          <div className="wrap container-page mo-pc__grid">
            <div className="mo-pc__text">
              <div>
                <h2 id="how-h" className="type-h2">
                  How buying a plot works
                </h2>
                <div className="mt-5 max-w-[46ch]">
                  <PlaceholderNote>These steps are a draft. The society will confirm or correct them.</PlaceholderNote>
                </div>
              </div>
              <ol className="mo-pc__steps">
                {steps.map((s) => (
                  <li key={s.title} className="mo-pc__step">
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                    <figure className="mo-pc__visual" {...pending(s.image)}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export; a bare <img> is what the scroll moment animates */}
                      <img
                        src={s.image.src}
                        srcSet={webpSrcSet(s.image)}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        width={s.image.width}
                        height={s.image.height}
                        alt={s.image.alt}
                        loading="lazy"
                        decoding="async"
                      />
                    </figure>
                  </li>
                ))}
              </ol>
            </div>
            <div className="mo-pc__visuals" />
          </div>
        </section>

        {/* 5. The promise: dark band, word-highlight beside one tall photograph */}
        <section
          id="promise"
          className="on-dark bg-forest-900 text-ivory-50"
          data-moment="word-highlight"
          aria-labelledby="promise-h"
        >
          <div className="wrap container-page grid content-start gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col justify-between gap-10 lg:col-span-7">
              <div>
                <h2 id="promise-h" className="type-eyebrow text-gold-400">
                  What we sell
                </h2>
                <p className="mo-wh__text mt-6">
                  Every plot on this site is in a development we own, manage or are authorised to market, and you can{" "}
                  <strong>walk the land</strong> before you agree to anything.
                </p>
              </div>
              <div>
                <ButtonLink href={whatsappLink(visitMessage)} variant="gold" icon="whatsapp" external>
                  Book a site visit
                </ButtonLink>
              </div>
            </div>
            <div className="promise__photo lg:col-span-4 lg:col-start-9" {...pending(homeMedia.promise)}>
              <ResponsiveImage image={homeMedia.promise} sizes="(min-width: 1024px) 400px, 100vw" />
            </div>
          </div>
        </section>

        {/* 6. Questions before a visit */}
        <section id="visit" className="bg-ivory-50" aria-labelledby="visit-h">
          <div className="wrap container-page grid content-start gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-6">
              <h2 id="visit-h" className="type-h2 max-w-[14ch]">
                Questions before a visit
              </h2>
              <dl className="mt-8 grid gap-6">
                <div>
                  <dt className="type-eyebrow flex items-center gap-2 text-gold-700">
                    <Icon name="whatsapp" className="size-4 text-brand-green" />
                    WhatsApp
                  </dt>
                  <dd className="mt-2 font-display text-[2rem] leading-none tabular-nums">
                    <a
                      href={whatsappLink(visitMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-quiet"
                    >
                      {site.whatsapp.display}
                      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="type-eyebrow flex items-center gap-2 text-gold-700">
                    <Icon name="pin" className="size-4 text-gold-500" />
                    Office
                  </dt>
                  <dd className="mt-2 text-[1.125rem] leading-snug">
                    {site.office.building}, {site.office.unit}
                    <span className="mt-2 block">
                      <Placeholder>town, map pin and opening hours</Placeholder>
                    </span>
                  </dd>
                </div>
              </dl>
              <div className="mt-8">
                <ButtonLink href={whatsappLink(visitMessage)} icon="whatsapp" external>
                  Book a site visit
                </ButtonLink>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <FaqList faqs={faqs} />
            </div>
          </div>
        </section>
      </main>

      {/* 7. footer.closing: close-word, then the footer columns */}
      <SiteFooter
        close={
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
            <h2 className="close-word font-display lg:col-span-6">Book a site visit</h2>
            <div className="lg:col-span-6">
              <p className="type-lead max-w-[36ch] text-ivory-300">
                Tell us which development you want to see and a day that suits you.
              </p>
              <ButtonLink href={whatsappLink(visitMessage)} variant="gold" icon="whatsapp" external className="mt-6">
                Message us on WhatsApp
              </ButtonLink>
            </div>
          </div>
        }
      />
      <HomeMotion />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}

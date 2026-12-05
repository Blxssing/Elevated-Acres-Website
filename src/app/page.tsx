import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { ParcelShape } from "@/components/ParcelShape";
import { Placeholder, PlaceholderNote } from "@/components/Placeholder";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SurveyPlan } from "@/components/SurveyPlan";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { site, whatsappLink } from "@/content/site";

// Draft copy for the society to approve. Facts come only from src/content/site.ts.

const steps = [
  { title: "Message us on WhatsApp", body: "Tell us the area you are interested in and your budget." },
  { title: "Visit the land", body: "See the plot and its beacons in person before you decide." },
  { title: "Agree the price and payment", body: "Settle the price and how you will pay, in writing." },
  { title: "Complete the paperwork", body: "Sign the sale agreement and follow the title process with the society." },
];

const projectSlots = [0, 1, 2];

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

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        {/* Hero */}
        <section id="top" className="on-dark relative isolate overflow-hidden bg-brand-green text-white">
          <div className="mx-auto grid max-w-6xl px-4 sm:px-6 lg:min-h-[600px] lg:grid-cols-12 lg:items-center">
            <div className="relative z-10 pb-8 pt-10 sm:pt-14 lg:col-span-6 lg:py-20">
              <h1 className="type-display max-w-[11ch]">Your reputable land partners</h1>
              <p className="type-lead mt-5 max-w-[34ch] text-white/90">
                {site.name} helps members find and buy land in Kenya. Ask about current projects and site visits on
                WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={whatsappLink("Hello Elevated Acres, I would like to ask about your current projects.")}
                  variant="gold"
                  icon="whatsapp"
                  external
                >
                  Chat on WhatsApp
                </ButtonLink>
                <ButtonLink href="#projects" variant="outline-light">
                  See current projects
                </ButtonLink>
              </div>
            </div>
          </div>
          {/* The plan sits below the text on phones and fills the right of the band on large screens. */}
          <div className="relative h-[260px] sm:h-[340px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
            <SurveyPlan className="absolute inset-0 h-full w-full" />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 bg-gradient-to-r from-brand-green to-transparent lg:block" />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" aria-labelledby="projects-title" className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 id="projects-title" className="type-h2 text-brand-green lg:col-span-5">
                Current projects
              </h2>
              <div className="lg:col-span-7">
                <PlaceholderNote>
                  The society has not supplied its project list yet. Each card below holds the place of one project.
                  Names, locations, plot sizes, prices and title status will be added only from the society&rsquo;s own
                  records.
                </PlaceholderNote>
              </div>
            </div>

            <p className="mt-8 text-[0.9375rem] text-muted md:hidden" aria-hidden="true">
              Swipe sideways to see all three.
            </p>
            {/* Phones: a swipeable row, so placeholder cards don't stack into a long scroll. */}
            <ul className="-mx-4 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-3 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
              {projectSlots.map((i) => (
                <li
                  key={i}
                  className="flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[var(--radius-plot)] border border-line bg-white md:w-auto"
                >
                  <div className="aspect-[206/126] bg-mist">
                    <ParcelShape variant={i} />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-5">
                    <h3 className="type-h3 text-ink">
                      <Placeholder>project name</Placeholder>
                    </h3>
                    <dl className="grid grid-cols-[6.25rem_1fr] gap-x-2 gap-y-2.5 text-[0.9375rem]">
                      <dt className="text-muted">Location</dt>
                      <dd>
                        <Placeholder>location</Placeholder>
                      </dd>
                      <dt className="text-muted">Plot sizes</dt>
                      <dd>
                        <Placeholder>plot sizes</Placeholder>
                      </dd>
                      <dt className="text-muted">Price</dt>
                      <dd>
                        <Placeholder>price</Placeholder>
                      </dd>
                      <dt className="text-muted">Title status</dt>
                      <dd>
                        <Placeholder>title status</Placeholder>
                      </dd>
                    </dl>
                    <ButtonLink
                      href={whatsappLink("Hello Elevated Acres, please send me details of your current projects.")}
                      variant="outline-green"
                      icon="whatsapp"
                      external
                      className="mt-auto"
                    >
                      Ask about this project
                    </ButtonLink>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="bg-mist">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-4">
              <h2 id="how-title" className="type-h2 text-brand-green">
                How buying land with us works
              </h2>
              <div className="mt-6">
                <PlaceholderNote>These steps are a draft. The society will confirm or correct them.</PlaceholderNote>
              </div>
            </div>
            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-plot)] border border-line bg-line sm:grid-cols-2 lg:col-span-8">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-5 bg-white p-6">
                  <span
                    aria-hidden="true"
                    className="font-display text-[3.5rem] font-semibold leading-[0.8] text-brand-maroon"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="type-h3 text-ink">{s.title}</h3>
                    <p className="mt-2 text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Member stories */}
        <section aria-labelledby="stories-title" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24">
            <h2 id="stories-title" className="type-h2 text-brand-green lg:col-span-5">
              Member stories
            </h2>
            <div
              data-placeholder=""
              className="rounded-[var(--radius-plot)] border-2 border-dashed border-line p-6 sm:p-8 lg:col-span-7"
            >
              <p className="font-display text-[1.5rem] font-semibold text-ink">No member stories yet</p>
              <p className="mt-2 max-w-[52ch] text-muted">
                Stories from real members will appear here once they agree to share them. Nothing will be written on
                their behalf.
              </p>
              <p className="mt-4">
                <Placeholder>member stories, with each member&rsquo;s permission</Placeholder>
              </p>
            </div>
          </div>
        </section>

        {/* Visit */}
        <section id="visit" aria-labelledby="visit-title" className="on-dark bg-green-deep text-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <h2 id="visit-title" className="type-h2 max-w-[16ch]">
              Message us or visit the office
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              <div>
                <h3 className="type-h3 text-gold-light">WhatsApp</h3>
                <p className="mt-3 font-display text-[2.25rem] font-semibold leading-none tracking-[0.01em]">
                  <a href={`tel:${site.whatsapp.e164}`} className="hover:underline">
                    {site.whatsapp.display}
                  </a>
                </p>
                <div className="mt-5">
                  <ButtonLink
                    href={whatsappLink("Hello Elevated Acres, I would like to ask about your land.")}
                    variant="gold"
                    icon="whatsapp"
                    external
                  >
                    Chat on WhatsApp
                  </ButtonLink>
                </div>
              </div>

              <div>
                <h3 className="type-h3 text-gold-light">Office</h3>
                <address className="mt-3 flex gap-3 not-italic">
                  <Icon name="pin" className="mt-1 size-5 shrink-0 text-gold-light" />
                  <span className="text-[1.125rem] leading-snug">
                    {site.office.building}
                    <br />
                    {site.office.unit}
                  </span>
                </address>
                <p className="mt-4">
                  <Placeholder tone="dark">town, map pin and opening hours</Placeholder>
                </p>
              </div>

              <div>
                <h3 className="type-h3 text-gold-light">Find us on</h3>
                <ul className="mt-3 space-y-3">
                  {site.social.map((s) => (
                    <li key={s.network} className="flex items-center gap-3">
                      <Icon name={s.icon} className="size-5 shrink-0 text-gold-light" />
                      <span>
                        <span className="text-white/75">{s.network}: </span>
                        {s.account}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  <Placeholder tone="dark">profile links</Placeholder>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFab />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}

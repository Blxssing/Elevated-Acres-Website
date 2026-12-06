import Link from "next/link";
import { Icon } from "@/components/Icon";
import { HomeFooter } from "@/components/home/HomeFooter";
import { BannerVideo } from "@/components/home/BannerVideo";
import { HeroFabToggle } from "@/components/home/HeroFabToggle";
import { HomeHeader } from "@/components/home/HomeHeader";
import { LandScene, type Step } from "@/components/land-scene/LandScene";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SampleBadge } from "@/components/Sample";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import type { IconName } from "@/content/icons";
import { getLocations, getProjects, showDemo } from "@/content/listings";
import { plotSizeLabel } from "@/content/listings/format";
import type { ImageAsset, Project } from "@/content/listings/types";
import { homeMedia, isPending } from "@/content/media/home";
import { site, whatsappLink } from "@/content/site";
import { lxDisplay, lxSans } from "./home-fonts";
import "./home.css";

/*
  Homepage after the owner's reference mockup ("Lumora", .impeccable/mocks/lumora-reference.jpg),
  followed in its own look: photo hero with the navigation laid over it and a frosted card, a
  statement row, a wide banner, four service cards, three featured plots, then the scroll-scrubbed
  land scene the owner asked to keep, and a slim footer. Elevated Acres words, logo and facts only.

  Photographs: every frame holds a labelled "Photo to come" image until the society uploads its own.
  Demo listings and the fictional quotes appear on preview deployments only (showDemo); production
  shows "coming soon" frames with no prices or places.
*/

const visitMessage = "Hello Elevated Acres, I would like to book a site visit.";
const askMessage = "Hello Elevated Acres, I would like to ask which plots are available.";

const steps: Step[] = [
  {
    title: "Message us on WhatsApp",
    body: "Tell us the area you want and your budget, and we suggest the plots that fit.",
  },
  {
    title: "Visit the land",
    body: "We take you to the plot on a day that suits you, so you see the land before you decide.",
  },
  {
    title: "See the beacons",
    body: "Check the plot's corners and its size on the ground, with the survey plan in hand.",
  },
  {
    title: "Agree and sign",
    body: "Settle the price and payment in writing, then follow the title process with the society.",
  },
];

/* The owner's own card copy (6 December 2026), word for word. */
const services: { icon: IconName; title: string; body: string; note?: string }[] = [
  {
    icon: "map",
    title: "Explore available plots",
    body: "Browse plots the society owns, manages, or is authorised to market. Show each plot’s location, size, price, and availability only when those details are confirmed.",
  },
  {
    icon: "footprints",
    title: "Visit the site",
    body: "Walk the land with our team before you decide.",
    note: "Booking and availability: To be confirmed.",
  },
  {
    icon: "wallet",
    title: "Understand payment options",
    body: "Ask about deposit and monthly payment options.",
    note: "Availability and terms: To be confirmed.",
  },
  {
    icon: "fileCheck",
    title: "Get title and transfer guidance",
    body: "Get guidance through the title and transfer process.",
    note: "Scope of assistance: To be confirmed. Buyers should conduct their own official checks.",
  },
];

/* FICTIONAL PLACEHOLDERS — DO NOT PUBLISH AS REAL REVIEWS. Made-up people, drawn avatars, preview
   deployments only. Replace only with real customer wording and permission to publish. */
const demoQuotes = [
  {
    name: "Wanjiru",
    town: "Nairobi",
    tone: "#d9cfc2",
    quote: "I appreciated being able to visit the site and ask questions before making a decision.",
  },
  {
    name: "Otieno",
    town: "Kisumu",
    tone: "#cdd3c8",
    quote: "The listing gave me a clear starting point for comparing plot size and price.",
  },
  {
    name: "Chebet",
    town: "Eldoret",
    tone: "#d6cfd6",
    quote: "It was helpful to contact the team and arrange a site visit.",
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

const sizeLine = (p: Project) =>
  p.plots.map((x) => (x.dimensions ? `${x.dimensions} (${plotSizeLabel[x.size]})` : plotSizeLabel[x.size])).join(", ");

/** The "Photo to come" label on a small frame, in HTML so it stays readable at any size. */
function PendingLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="lx-pending" aria-hidden="true">
      <span>Photo to come</span>
      {children}
    </span>
  );
}

/** A drawn avatar for a fictional quote: initials in a toned circle, never a photograph. */
function DrawnAvatar({ name, tone }: { name: string; tone: string }) {
  return (
    <svg viewBox="0 0 48 48" className="lx-avatar" aria-hidden="true">
      <circle cx="24" cy="24" r="23.25" fill={tone} stroke="#1d1d1b" strokeOpacity="0.18" strokeWidth="1.5" />
      <path d="M11 41c2.5-6.5 7.2-9.5 13-9.5s10.5 3 13 9.5" fill="none" stroke="#1d1d1b" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="20" r="7" fill="none" stroke="#1d1d1b" strokeOpacity="0.28" strokeWidth="1.5" />
      <text x="24" y="23.4" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#1d1d1b" fontFamily="var(--font-lx-sans), sans-serif">
        {name.charAt(0)}
      </text>
    </svg>
  );
}

export default async function Home() {
  const [projects, locations] = await Promise.all([getProjects(), getLocations()]);
  const featured = projects.slice(0, 3);
  const lead = featured[0];
  const county = (slug: string) => locations.find((l) => l.slug === slug)?.county;

  return (
    <div className={`lx ${lxDisplay.variable} ${lxSans.variable}`}>
      <HomeHeader />

      <main id="main">
        {/* Hero: the photograph to the edges, the headline across it, the frosted card on the right */}
        <section className="lx-hero" aria-labelledby="hero-h">
          <div className="lx-hero__photo" {...pending(homeMedia.hero)}>
            <ResponsiveImage image={homeMedia.hero} sizes="100vw" priority />
          </div>
          <div className="lx-shell lx-hero__inner">
            <h1 id="hero-h" className="lx-hero__title">
              See the Land First
            </h1>

            <div className="lx-hero__cta">
              <Link href="/plots-for-sale" className="lx-btn lx-btn--dark">
                View available plots
              </Link>
            </div>

            {isPending(homeMedia.hero) && (
              <p className="lx-hero__pending" aria-hidden="true">
                <span>Photo to come</span> A development at golden hour
              </p>
            )}

            <p className="lx-hero__lead">
              Plots for sale in Kenya, in developments we own, manage or are authorised to market. Walk the land
              with us before you decide.
            </p>

            <a href={whatsappLink(visitMessage)} target="_blank" rel="noopener noreferrer" className="lx-hero__wa">
              <span className="lx-round lx-round--light" aria-hidden="true">
                <Icon name="whatsapp" className="size-[18px]" />
              </span>
              <span>
                <span className="lx-hero__wa-num">{site.whatsapp.display}</span>
                <span className="lx-hero__wa-sub">Book a site visit on WhatsApp</span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>

            <aside className="lx-hero__card" aria-label={lead ? "Demo listing" : "Developments"}>
              <div className="lx-hero__thumbs">
                <div className="lx-frame" {...pending(homeMedia.heroThumb1)}>
                  <ResponsiveImage image={homeMedia.heroThumb1} sizes="(min-width: 1024px) 280px, 45vw" decorative />
                  {isPending(homeMedia.heroThumb1) && <PendingLabel>The development, close</PendingLabel>}
                </div>
                <div className="lx-frame" {...pending(homeMedia.heroThumb2)}>
                  <ResponsiveImage image={homeMedia.heroThumb2} sizes="(min-width: 1024px) 280px, 45vw" decorative />
                  {isPending(homeMedia.heroThumb2) && <PendingLabel>The view from the plots</PendingLabel>}
                </div>
              </div>
              <div className="lx-hero__card-body">
                {lead ? (
                  <>
                    <SampleBadge className="lx-badge" />
                    <p className="lx-hero__card-name">
                      <Icon name="pin" className="size-3.5 shrink-0" />
                      {lead.name}
                    </p>
                    <p className="lx-hero__card-sub">{sizeLine(lead)}</p>
                    <Link href={`/projects/${lead.slug}`} className="lx-btn lx-btn--dark lx-btn--block">
                      View plot
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="lx-hero__card-name">
                      <Icon name="pin" className="size-3.5 shrink-0" />
                      Developments coming soon
                    </p>
                    <p className="lx-hero__card-sub">Plots and prices to be confirmed</p>
                    <a
                      href={whatsappLink(askMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lx-btn lx-btn--dark lx-btn--block"
                    >
                      Ask on WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </>
                )}
              </div>
            </aside>
          </div>
        </section>

        {/* Statement row and the wide banner */}
        <section className="lx-section lx-intro" aria-labelledby="intro-h">
          <div className="lx-shell">
            <div className="lx-intro__row">
              <h2 id="intro-h" className="lx-h2">
                Plots for Sale in Kenya,
                <br /> Seen Before You Buy
              </h2>
              <p className="lx-intro__line">
                Land in developments we own, manage or are officially authorised to market.
              </p>
            </div>
            <div className="lx-banner" {...pending(homeMedia.banner)}>
              {isPending(homeMedia.banner) ? (
                <>
                  <ResponsiveImage image={homeMedia.banner} sizes="(min-width: 1312px) 1216px, 94vw" decorative />
                  {/* No video: a label, not a play control */}
                  <span className="lx-banner__note">
                    <span>Photo and site video to come</span> Drone view of the land
                  </span>
                </>
              ) : (
                <BannerVideo
                  src="/media/home/site-video.mp4"
                  poster={homeMedia.banner.src}
                  label="Play the Elevated Acres video, 10 seconds, with sound"
                >
                  <ResponsiveImage image={homeMedia.banner} sizes="(min-width: 1312px) 1216px, 94vw" decorative />
                </BannerVideo>
              )}
            </div>
          </div>
        </section>

        {/* What we do: the owner's four cards, with the plots button above them */}
        <section className="lx-section" aria-labelledby="help-h">
          <div className="lx-shell">
            <div className="lx-head">
              <h2 id="help-h" className="lx-h2">
                How We Help
              </h2>
              <Link href="/plots-for-sale" className="lx-btn lx-btn--dark">
                View available plots
              </Link>
            </div>
            <ul className="lx-services">
              {services.map((s) => (
                <li key={s.title} className="lx-service">
                  <Icon name={s.icon} className="lx-service__icon" />
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.note && <p className="lx-service__note">{s.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Featured plots: demo listings on previews, coming-soon frames in production */}
        <section className="lx-section" aria-labelledby="featured-h">
          <div className="lx-shell">
            <div className="lx-head">
              <h2 id="featured-h" className="lx-h2">
                Featured Plots
              </h2>
              {featured.length > 0 && (
                <Link href="/plots-for-sale" className="lx-link">
                  All plots
                  <Icon name="arrowRight" className="size-4" />
                </Link>
              )}
            </div>
            <ul className="lx-featured">
              {featured.length > 0
                ? featured.map((p) => (
                    <li key={p.slug}>
                      <article className="lx-plot">
                        <div className="lx-plot__photo" {...pending(p.gallery[0] ?? homeMedia.plotFrame)}>
                          <ResponsiveImage
                            image={p.gallery[0] ?? homeMedia.plotFrame}
                            sizes="(min-width: 1024px) 390px, (min-width: 640px) 45vw, 92vw"
                            decorative
                          />
                          {p.sample && <SampleBadge className="lx-plot__badge" />}
                        </div>
                        <div className="lx-plot__foot">
                          <div>
                            <h3>
                              <Link href={`/projects/${p.slug}`}>{p.name}</Link>
                            </h3>
                            <p>
                              {sizeLine(p)}
                              {county(p.location) ? ` · ${county(p.location)}` : ""}
                            </p>
                          </div>
                          <Icon name="arrowRight" className="lx-plot__go" />
                        </div>
                      </article>
                    </li>
                  ))
                : [0, 1, 2].map((i) => (
                    <li key={i}>
                      <article className="lx-plot lx-plot--soon">
                        <div className="lx-plot__photo" {...pending(homeMedia.plotFrame)}>
                          <ResponsiveImage
                            image={homeMedia.plotFrame}
                            sizes="(min-width: 1024px) 390px, (min-width: 640px) 45vw, 92vw"
                            decorative
                          />
                        </div>
                        <div className="lx-plot__foot">
                          <div>
                            <h3>Development coming soon</h3>
                            <p>Details to be confirmed</p>
                          </div>
                        </div>
                      </article>
                    </li>
                  ))}
            </ul>
            {featured.length === 0 && (
              <p className="lx-soon-note">
                Ask on WhatsApp which plots are open now:{" "}
                <a href={whatsappLink(askMessage)} target="_blank" rel="noopener noreferrer">
                  {site.whatsapp.display}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
          </div>
        </section>

        {/* The scroll-scrubbed land scene, kept from the previous homepage */}
        <LandScene
          steps={steps}
          action={
            <a href={whatsappLink(visitMessage)} target="_blank" rel="noopener noreferrer" className="lx-btn lx-btn--dark">
              <Icon name="whatsapp" className="size-4" />
              Book a site visit
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          }
        />

        {/* Fictional placeholder quotes: preview deployments only */}
        {showDemo && (
          <section className="lx-section" aria-labelledby="quotes-h" data-sample="">
            <div className="lx-shell">
              <div className="lx-head lx-head--stack">
                <h2 id="quotes-h" className="lx-h2">
                  What Buyers Say
                </h2>
                <p className="lx-quotes__intro">
                  Layout preview only. These quotes and people are made up; real customer words, shared with
                  permission, will replace them.
                </p>
              </div>
              <ul className="lx-quotes">
                {demoQuotes.map((q) => (
                  <li key={q.name}>
                    <figure className="lx-quote">
                      <span className="lx-quote__label">FICTIONAL PLACEHOLDER — NOT A CUSTOMER REVIEW</span>
                      <blockquote>
                        <p>“{q.quote}”</p>
                      </blockquote>
                      <figcaption>
                        <DrawnAvatar name={q.name} tone={q.tone} />
                        <span>
                          {q.name}, {q.town}
                          <span className="lx-quote__who">Fictional character, drawn avatar</span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <HomeFooter />
      {/* hidden while the hero (which holds its own WhatsApp link) is on screen */}
      <div className="lx-fab">
        <WhatsAppFab message={visitMessage} />
      </div>
      <HeroFabToggle />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}

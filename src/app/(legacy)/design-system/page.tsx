import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowLink, ButtonLink } from "@/components/Button";
import { CtaBand, FactList, FaqList, FeatureList, PriceTable } from "@/components/content";
import { Gallery } from "@/components/Gallery";
import { LocationTile } from "@/components/LocationTile";
import { MediaFrame } from "@/components/media/MediaFrame";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { VideoLoop } from "@/components/media/VideoLoop";
import { VideoRail } from "@/components/media/VideoRail";
import { PageShell } from "@/components/PageShell";
import { Placeholder, PlaceholderNote } from "@/components/Placeholder";
import { ProjectCard } from "@/components/ProjectCard";
import { SampleBadge, SampleBanner } from "@/components/Sample";
import { Eyebrow, SectionHeader } from "@/components/Section";
import { getLocations, getProjects } from "@/content/listings";
import { developmentKindLabel, titleLabel, TBC } from "@/content/listings/format";
import { demoClips, demoIllustration, demoLoop, demoTall } from "@/content/media/demo";

export const metadata: Metadata = {
  title: "Design system",
  description: "Colours, type and components for the Elevated Acres website.",
  robots: { index: false, follow: false },
};

type Swatch = { token: string; hex: string; use: string; text: "light" | "dark" };

const palette: { group: string; swatches: Swatch[] }[] = [
  {
    group: "Forest",
    swatches: [
      { token: "forest-950", hex: "#0B1F0E", use: "Footer, deepest bands, video scrims. Ivory on it 16.3:1.", text: "light" },
      { token: "forest-900", hex: "#12301A", use: "Primary dark bands, header on scroll. Ivory on it 13.5:1.", text: "light" },
      { token: "forest-800", hex: "#1A4425", use: "Hover on dark, cards on dark. Ivory on it 10.4:1.", text: "light" },
      { token: "brand-green", hex: "#1C6605", use: "Logo green. Primary buttons on ivory. White on it 7.1:1.", text: "light" },
    ],
  },
  {
    group: "Ivory",
    swatches: [
      { token: "ivory-50", hex: "#FBF8F2", use: "Page background.", text: "dark" },
      { token: "ivory-100", hex: "#F5F0E6", use: "Alternate sections, table heads.", text: "dark" },
      { token: "ivory-200", hex: "#EAE2D3", use: "Lines and dividers; image loading colour.", text: "dark" },
      { token: "ivory-300", hex: "#D9D2C3", use: "Secondary text on dark. 9.5:1 on forest-900.", text: "dark" },
    ],
  },
  {
    group: "Charcoal",
    swatches: [
      { token: "charcoal-900", hex: "#1C1F1D", use: "Body text and headings. 15.7:1 on ivory-50.", text: "light" },
      { token: "charcoal-700", hex: "#3A403C", use: "Strong secondary text, intros.", text: "light" },
      { token: "charcoal-500", hex: "#5E655F", use: "Captions, labels. 5.7:1 on ivory-50.", text: "light" },
    ],
  },
  {
    group: "Gold and maroon",
    swatches: [
      { token: "gold-400", hex: "#C9A56A", use: "On dark only: eyebrows, numerals, the gold button. 6.2:1 on forest-900.", text: "dark" },
      { token: "gold-500", hex: "#B8904F", use: "Hairlines and icons on ivory. Never text (2.8:1).", text: "dark" },
      { token: "gold-700", hex: "#8C6A33", use: "Gold text on ivory: eyebrows, small labels. 4.7:1.", text: "light" },
      { token: "brand-maroon", hex: "#990100", use: "Rare: SAMPLE labels, placeholders, focus ring. 8.4:1 on ivory.", text: "light" },
    ],
  },
];

const typeScale = [
  { cls: "type-display", label: "Display", spec: "Fraunces 400, 44–96px, line 1.0", sample: "Land you can stand on" },
  { cls: "type-h1", label: "Heading 1", spec: "Fraunces 400, 38–64px, line 1.05", sample: "Plots for sale" },
  { cls: "type-h2", label: "Heading 2", spec: "Fraunces 400, 30–48px, line 1.1", sample: "How buying works" },
  { cls: "type-h3", label: "Heading 3", spec: "Fraunces 500, 22–28px, line 1.2", sample: "Visit the land first" },
  { cls: "type-lead", label: "Lead", spec: "Instrument Sans 400, 18–22px, line 1.5", sample: "See the plot and its beacons in person before you decide." },
  { cls: "", label: "Body", spec: "Instrument Sans 400, 17px, line 1.65, at most 68 characters", sample: "Before you pay, ask to see the title documents and carry out an official search on the land." },
  { cls: "type-small", label: "Small", spec: "Instrument Sans 400, 15px, line 1.5", sample: "Captions, labels and table text." },
];

function Block({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-ivory-200 py-16 lg:py-20">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id={`${id}-title`} className="type-h3">
            {title}
          </h2>
          {intro && <p className="type-small mt-3 max-w-[36ch] text-charcoal-500">{intro}</p>}
        </div>
        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>
    </section>
  );
}

const toc = [
  ["colour", "Colour"],
  ["type", "Type"],
  ["buttons", "Buttons and links"],
  ["headers", "Section headers"],
  ["cards", "Cards and tiles"],
  ["facts", "Facts, prices, features"],
  ["media", "Images and video"],
  ["gallery", "Gallery"],
  ["faq", "FAQ"],
  ["labels", "Placeholders and labels"],
  ["cta", "Enquiry band"],
] as const;

export default async function DesignSystem() {
  const [projects, locations] = await Promise.all([getProjects(), getLocations()]);
  const p = projects[0];
  const locName = (slug: string) => locations.find((l) => l.slug === slug)?.name ?? slug;
  // Production builds carry no demo listings, so this reference page is preview-only.
  if (!p) {
    return (
      <PageShell>
        <div className="container-page py-24">
          <h1 className="type-h2">Design reference</h1>
          <p className="mt-4 max-w-[60ch] text-charcoal-700">This page is shown on preview deployments only.</p>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <SampleBanner>
        This reference page shows the components with fictional sample data and test media. Nothing on it describes a
        real development.
      </SampleBanner>

      <div className="container-page">
        <header className="py-16 lg:py-24">
          <Eyebrow>Elevated Acres</Eyebrow>
          <h1 className="type-display mt-5">Design system</h1>
          <p className="type-lead mt-6 max-w-[56ch] text-charcoal-700">
            Premium editorial, quiet confidence: ivory pages, deep forest bands, charcoal type and gold as a thin line.
            Tokens live in <code className="text-[0.9em]">src/app/globals.css</code>, components in{" "}
            <code className="text-[0.9em]">src/components</code>, rules in DESIGN.md.
          </p>
          <nav aria-label="On this page" className="mt-10">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="link-quiet inline-flex min-h-11 items-center">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <Block id="colour" title="Colour" intro="Contrast ratios are computed (WCAG 2.x). One dark band per screen at most; gold never fills a large area.">
          <div className="space-y-10">
            {palette.map((g) => (
              <div key={g.group}>
                <h3 className="type-eyebrow text-charcoal-500">{g.group}</h3>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {g.swatches.map((c) => (
                    <li key={c.token}>
                      <div
                        className={`flex h-24 items-end rounded-[var(--radius-card)] p-3 ring-1 ring-inset ring-charcoal-900/5 ${c.text === "light" ? "text-ivory-50" : "text-charcoal-900"}`}
                        style={{ background: c.hex }}
                      >
                        <span className="text-[0.8125rem] font-semibold tabular-nums">{c.hex}</span>
                      </div>
                      <p className="mt-3 text-[0.9375rem] font-semibold">
                        <code>{c.token}</code>
                      </p>
                      <p className="type-small mt-1 text-charcoal-500">{c.use}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Type" intro="Fraunces for display, Instrument Sans for text and interface. Sentence case everywhere.">
          <ul className="divide-y divide-ivory-200 border-y border-ivory-200">
            {typeScale.map((t) => (
              <li key={t.label} className="grid gap-3 py-6 md:grid-cols-[12rem_1fr]">
                <div>
                  <p className="text-[0.9375rem] font-semibold">{t.label}</p>
                  <p className="type-small text-charcoal-500">{t.spec}</p>
                </div>
                <p className={`${t.cls} min-w-0`}>{t.sample}</p>
              </li>
            ))}
            <li className="grid gap-3 py-6 md:grid-cols-[12rem_1fr]">
              <div>
                <p className="text-[0.9375rem] font-semibold">Eyebrow</p>
                <p className="type-small text-charcoal-500">Instrument Sans 600, 13–14px, +0.12em</p>
              </div>
              <Eyebrow>Current developments</Eyebrow>
            </li>
          </ul>
        </Block>

        <Block id="buttons" title="Buttons and links" intro="48px minimum height, 2px corners. Labels say exactly what happens. One gold action per dark band.">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] border border-ivory-200 p-6">
              <ButtonLink href="#buttons" icon="whatsapp">
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href="#buttons" variant="secondary">
                See plots for sale
              </ButtonLink>
              <ArrowLink href="#buttons">All developments</ArrowLink>
            </div>
            <div className="on-dark flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] bg-forest-900 p-6 text-ivory-50">
              <ButtonLink href="#buttons" variant="gold" icon="whatsapp">
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href="#buttons" variant="light">
                Book a site visit
              </ButtonLink>
              <ArrowLink href="#buttons" tone="dark">
                How buying works
              </ArrowLink>
            </div>
          </div>
          <p className="mt-6 max-w-[68ch]">
            Inline links use a gold hairline underline that firms up on hover:{" "}
            <a href="#buttons" className="link-quiet">
              read the due diligence guide
            </a>
            .
          </p>
        </Block>

        <Block id="headers" title="Section headers" intro="Eyebrow, heading, optional intro and one action. Headings stay under 22 characters a line.">
          <div className="space-y-6">
            <div className="rounded-[var(--radius-card)] border border-ivory-200 p-6 sm:p-10">
              <SectionHeader
                eyebrow="Current developments"
                title="Land that is ready to visit"
                intro="Every development lists its price, plot sizes, payment plan and title status."
                action={<ArrowLink href="#headers">See all plots</ArrowLink>}
              />
            </div>
            <div className="on-dark rounded-[var(--radius-card)] bg-forest-900 p-6 text-ivory-50 sm:p-10">
              <SectionHeader dark eyebrow="How it works" title="From first message to title deed" />
            </div>
          </div>
        </Block>

        <Block id="cards" title="Cards and tiles" intro="The whole card is one link. Badges sit top right so they never cover a label in the picture.">
          <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
            {projects.slice(0, 2).map((x) => (
              <ProjectCard key={x.slug} project={{ ...x, kind: x.kind ?? "owned" }} locationName={locName(x.location)} />
            ))}
            <div className="grid grid-cols-2 gap-4 md:col-span-2 xl:col-span-1 xl:grid-cols-1">
              {locations.slice(0, 1).map((l) => (
                <LocationTile
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  name={l.name}
                  county={l.county}
                  count={projects.filter((x) => x.location === l.slug).length}
                  image={demoTall}
                  sample={l.sample}
                />
              ))}
            </div>
          </div>
          <p className="type-small mt-6 text-charcoal-500">
            Development kinds shown on cards: {Object.values(developmentKindLabel).join(", ")}. The kind on these sample
            cards is sample data too.
          </p>
        </Block>

        <Block id="facts" title="Facts, prices, features" intro="Values come only from the listing data. Missing facts show a placeholder, never a guess.">
          <div className="space-y-10">
            <div className="flex items-center gap-3">
              <SampleBadge />
              <span className="type-small text-charcoal-500">All values below are from {p.name}, a demo listing.</span>
            </div>
            <FactList
              columns={3}
              items={[
                { label: "Location", value: locName(p.location) },
                { label: "Title status", value: titleLabel(p) },
                { label: "Smallest deposit", value: p.paymentPlan ? `KES ${p.paymentPlan.minDeposit.toLocaleString("en-KE")}` : TBC },
                { label: "Longest plan", value: p.paymentPlan ? `${p.paymentPlan.maxMonths} months` : TBC },
                { label: "Availability", value: <Placeholder>availability, with the date confirmed</Placeholder> },
                { label: "Kind", value: <Placeholder>owned, managed or authorised</Placeholder> },
              ]}
            />
            <PriceTable plots={p.plots} caption={`Plot sizes and prices at ${p.name}`} />
            <FeatureList items={p.features} />
          </div>
        </Block>

        <Block
          id="media"
          title="Images and video"
          intro="Pre-encoded AVIF and WebP from scripts/media/encode.sh. Video loads only in view, never under reduced motion or Save-Data, and always has a pause button."
        >
          <div className="space-y-12">
            <div className="grid gap-6 md:grid-cols-2">
              <MediaFrame ratio="3/2" source="illustration" caption="MediaFrame with an illustration: the label is automatic.">
                <ResponsiveImage image={demoIllustration} sizes="(min-width: 1024px) 440px, 100vw" />
              </MediaFrame>
              <MediaFrame ratio="3/2" caption="VideoLoop: a silent background loop with its poster. Test pattern, not footage.">
                <VideoLoop video={demoLoop} sizes="(min-width: 1024px) 440px, 100vw" />
              </MediaFrame>
            </div>
            <div>
              <h3 className="type-eyebrow text-charcoal-500">Video rail</h3>
              <p className="type-small mt-2 max-w-[60ch] text-charcoal-500">
                Click to play. Starting one pauses any other; scrolling away pauses too. Clips here are a test pattern.
              </p>
              <div className="mt-6">
                <VideoRail videos={demoClips} label="Test video clips" />
              </div>
            </div>
          </div>
        </Block>

        <Block id="gallery" title="Gallery" intro="A link to each full-size file without JavaScript; a lightbox with it. Arrow keys, swipe, Escape.">
          <Gallery images={p.gallery} label={`${p.name} pictures`} />
        </Block>

        <Block id="faq" title="FAQ" intro="Native details and summary: no JavaScript, keyboard and screen-reader friendly.">
          <FaqList
            faqs={[
              {
                question: "Example question: how do I book a site visit?",
                answer: "Example answer. The society will write and approve every real answer before launch.",
              },
              {
                question: "Example question: can I pay in instalments?",
                answer: "Example answer. Real payment terms come from each development's listing data.",
              },
              {
                question: "Example question: how do I check the title?",
                answer: "Example answer. The Due Diligence page will explain an official search in the society's words.",
              },
            ]}
          />
        </Block>

        <Block id="labels" title="Placeholders and labels" intro="Each carries a data attribute (data-placeholder, data-sample, data-illustration) so none reaches launch unnoticed.">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4 rounded-[var(--radius-card)] border border-ivory-200 p-6">
              <p>
                Office hours: <Placeholder>opening hours</Placeholder>
              </p>
              <PlaceholderNote>The society has not supplied this yet.</PlaceholderNote>
              <p className="flex items-center gap-3">
                <SampleBadge /> <span className="type-small text-charcoal-500">Fictional listing data</span>
              </p>
            </div>
            <div className="on-dark space-y-4 rounded-[var(--radius-card)] bg-forest-900 p-6 text-ivory-50">
              <p>
                Office hours: <Placeholder tone="dark">opening hours</Placeholder>
              </p>
              <PlaceholderNote tone="dark">The society has not supplied this yet.</PlaceholderNote>
            </div>
          </div>
        </Block>
      </div>

      <div id="cta">
        <CtaBand
          title="Ask about a development"
          body="Tell us the area and budget you have in mind. We reply on WhatsApp."
          message="Hello Elevated Acres, I would like to ask about your developments."
          secondary={{ href: "/plots-for-sale", label: "See plots for sale" }}
        />
      </div>
    </PageShell>
  );
}

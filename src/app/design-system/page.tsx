import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { ParcelShape } from "@/components/ParcelShape";
import { Placeholder, PlaceholderNote } from "@/components/Placeholder";
import { SurveyPlan } from "@/components/SurveyPlan";

export const metadata: Metadata = {
  title: "Design system",
  description: "Colours, type and components for the Elevated Acres website.",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Brand green", token: "brand-green", hex: "#1C6605", use: "Hero and section bands, primary buttons, headings on white. 7.1:1 with white.", dark: true },
  { name: "Brand maroon", token: "brand-maroon", hex: "#990100", use: "Step numbers, placeholders, focus rings, secondary actions. 8.9:1 with white.", dark: true },
  { name: "Gold dark", token: "gold-dark", hex: "#CB801A", use: "Gradient start and end. Decoration only: 3.2:1 on white, too low for text.", dark: true },
  { name: "Gold light", token: "gold-light", hex: "#FEF9B7", use: "Gradient highlight, labels on dark green (6.6:1 on brand green).", dark: false },
  { name: "Green deep", token: "green-deep", hex: "#123F04", use: "Contact band, hover state for green buttons.", dark: true },
  { name: "Green night", token: "green-night", hex: "#0E2A05", use: "Footer; text on the gold button (4.9:1 at the gold's darkest point).", dark: true },
  { name: "Ink", token: "ink", hex: "#1A2316", use: "Body text and headings on white.", dark: true },
  { name: "Muted", token: "muted", hex: "#4A5442", use: "Secondary text. 8.0:1 on white, 7.2:1 on mist.", dark: true },
  { name: "Mist", token: "mist", hex: "#F1F5EC", use: "Alternate section background, card picture panels.", dark: false },
  { name: "Line", token: "line", hex: "#D5E0CC", use: "Borders and dividers.", dark: false },
];

const typeScale = [
  { cls: "type-display", label: "Display, Barlow Condensed 600", sample: "Your reputable land partners", note: "44–84px, line height 0.95. Hero headline only." },
  { cls: "type-h2", label: "Heading 2, Barlow Condensed 600", sample: "Current projects", note: "32–52px, line height 1." },
  { cls: "type-h3", label: "Heading 3, Barlow Condensed 600", sample: "Visit the land", note: "24px, line height 1.1." },
  { cls: "type-lead", label: "Lead, Barlow 400", sample: "Ask about current projects and site visits on WhatsApp.", note: "18–21px, line height 1.5." },
  { cls: "", label: "Body, Barlow 400", sample: "See the plot and its beacons in person before you decide.", note: "17px, line height 1.6, under 70 characters a line." },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-12">
      <h2 className="type-h2 text-brand-green">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

export default function DesignSystem() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      <header className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="type-display text-brand-green">Design system</h1>
          <p className="type-lead mt-3 max-w-[52ch] text-muted">
            The tokens and components behind the Elevated Acres website. Source of truth: src/app/globals.css and
            src/components. Notes in DESIGN.md.
          </p>
        </div>
        <Logo className="h-28 w-auto" />
      </header>

      <Section title="Colour">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colours.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-[var(--radius-plot)] border border-line">
              <div className="flex h-24 items-end p-3" style={{ background: c.hex }}>
                <span className={`font-display text-xl font-semibold ${c.dark ? "text-white" : "text-ink"}`}>{c.hex}</span>
              </div>
              <div className="p-4">
                <p className="font-semibold">{c.name}</p>
                <p className="text-[0.9375rem] text-muted">
                  <code>{c.token}</code>
                </p>
                <p className="mt-2 text-[0.9375rem]">{c.use}</p>
              </div>
            </li>
          ))}
          <li className="overflow-hidden rounded-[var(--radius-plot)] border border-line">
            <div className="bg-gold flex h-24 items-end p-3">
              <span className="font-display text-xl font-semibold text-green-night">Gold gradient</span>
            </div>
            <div className="p-4">
              <p className="font-semibold">Gold sheen</p>
              <p className="text-[0.9375rem] text-muted">
                <code>.bg-gold</code>
              </p>
              <p className="mt-2 text-[0.9375rem]">#CB801A to #FEF9B7 and back, as in the logo. Main action on dark green only.</p>
            </div>
          </li>
        </ul>
      </Section>

      <Section title="Type">
        <ul className="divide-y divide-line">
          {typeScale.map((t) => (
            <li key={t.label} className="grid gap-2 py-6 md:grid-cols-[16rem_1fr]">
              <div>
                <p className="font-semibold">{t.label}</p>
                <p className="text-[0.9375rem] text-muted">{t.note}</p>
              </div>
              <p className={`${t.cls} ${t.cls.startsWith("type-h") || t.cls === "type-display" ? "font-display font-semibold" : ""}`}>
                {t.sample}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 max-w-[70ch] text-muted">
          Sentence case everywhere. No all-caps labels, no single highlighted word in a headline.
        </p>
      </Section>

      <Section title="Buttons">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="on-dark flex flex-wrap gap-3 rounded-[var(--radius-plot)] bg-brand-green p-6">
            <ButtonLink href="#" variant="gold" icon="whatsapp">
              Chat on WhatsApp
            </ButtonLink>
            <ButtonLink href="#" variant="outline-light">
              See current projects
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-3 rounded-[var(--radius-plot)] border border-line p-6">
            <ButtonLink href="#" variant="green" icon="whatsapp">
              WhatsApp
            </ButtonLink>
            <ButtonLink href="#" variant="maroon">
              Book a site visit
            </ButtonLink>
            <ButtonLink href="#" variant="outline-green">
              Ask about this project
            </ButtonLink>
          </div>
        </div>
        <p className="mt-4 max-w-[70ch] text-muted">
          At least 48px tall. Labels say exactly what happens. Gold is reserved for the single main action on dark green.
        </p>
      </Section>

      <Section title="Placeholders">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-[var(--radius-plot)] border border-line p-6">
            <p>
              Price: <Placeholder>price</Placeholder>
            </p>
            <PlaceholderNote>The society has not supplied this yet.</PlaceholderNote>
          </div>
          <div className="on-dark space-y-4 rounded-[var(--radius-plot)] bg-green-deep p-6 text-white">
            <p>
              Office hours: <Placeholder tone="dark">opening hours</Placeholder>
            </p>
            <PlaceholderNote tone="dark">The society has not supplied this yet.</PlaceholderNote>
          </div>
        </div>
        <p className="mt-4 max-w-[70ch] text-muted">
          Used for anything the society has not confirmed: listings, prices, title status, testimonials, address details.
          Every placeholder carries <code>data-placeholder</code>, so none can slip into launch unnoticed.
        </p>
      </Section>

      <Section title="Survey motif">
        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-plot)] bg-brand-green">
            <SurveyPlan className="absolute inset-0 h-full w-full" />
          </div>
          <div className="space-y-4">
            <div className="aspect-[206/126] overflow-hidden rounded-[var(--radius-plot)] border border-line bg-mist">
              <ParcelShape variant={1} />
            </div>
            <p className="text-muted">
              Contour lines for elevation, parcel lines and gold beacons for land. Drawn in SVG: no photos until the
              society supplies real ones, and no names or measurements, because these are illustrations, not projects.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}

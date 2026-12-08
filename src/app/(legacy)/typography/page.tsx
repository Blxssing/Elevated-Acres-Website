import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import hero from "../../../../public/media/home/hero.json";

/*
  The type test page (owner's spec, 8 Dec): h1–h3, body, a label, a button, and hero text over a
  dark photo, all from the tokens in globals.css. No font size is set here. Not linked from the
  site and kept out of search engines.
*/
export const metadata: Metadata = {
  title: "Typography",
  robots: { index: false, follow: false },
};

const whatsapp =
  "https://wa.me/254705563546?text=" +
  encodeURIComponent("Hello Elevated Acres, I'd like to book a site visit to Bahati Elevated Gardens.");

export default function TypographyPage() {
  return (
    <main className="container-page py-16 lg:py-24">
      <p className="type-label text-[#5c5c5c]">Typography · test page</p>

      <section aria-labelledby="t-headings" className="mt-10 space-y-8 border-t border-black/15 pt-10">
        <h2 id="t-headings" className="type-label">Headings · Playfair Display</h2>
        <h1>Own Land in Bahati</h1>
        <h2>Plots for sale, seen before you buy</h2>
        <h3>Ready titles on 50 × 100 ft plots</h3>
      </section>

      <section aria-labelledby="t-body" className="mt-16 space-y-6 border-t border-black/15 pt-10">
        <h2 id="t-body" className="type-label">Body · Inter</h2>
        <p>
          Bahati Elevated Gardens sits along the Nakuru–Nyahururu Highway, opposite the Affordable
          Housing Project. Every plot is 50 × 100 ft and comes with a ready title. Come and walk the
          land with us, ask every question you have, and decide in your own time.
        </p>
        <p className="type-small">
          Small text: Elevated Acres Housing Co-operative Society, Reg. No. CS/28660. Lydia Arcade,
          Kenyatta Avenue, 3rd Floor, Room 306, Nakuru.
        </p>
      </section>

      <section aria-labelledby="t-ui" className="mt-16 space-y-6 border-t border-black/15 pt-10">
        <h2 id="t-ui" className="type-label">Label and button · Inter</h2>
        <p className="type-label">Bahati · Nakuru County</p>
        <ButtonLink href={whatsapp} icon="whatsapp" external>
          Book a site visit on WhatsApp
        </ButtonLink>
      </section>

      <section aria-labelledby="t-hero" className="mt-16 border-t border-black/15 pt-10">
        <h2 id="t-hero" className="type-label">Hero text over a dark image</h2>
        <div className="relative mt-6 overflow-hidden">
          <picture>
            {hero.sources.map((s) => (
              <source key={s.type} type={s.type} srcSet={s.srcSet} sizes="(min-width: 1312px) 1216px, 100vw" />
            ))}
            <img
              src={hero.src}
              alt={hero.alt}
              width={hero.width}
              height={hero.height}
              className="aspect-[4/5] w-full object-cover sm:aspect-[16/9]"
            />
          </picture>
          <div className="hero-scrim absolute inset-0 flex flex-col justify-end gap-4 p-6 text-white sm:p-12">
            <p className="type-label">Elevated Acres</p>
            <p className="type-h1 max-w-[16ch]">Own Land in Bahati</p>
            <p className="max-w-[44ch]">
              Ready-title 50 × 100 ft plots along the Nakuru–Nyahururu Highway. Walk them with us
              before you decide.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

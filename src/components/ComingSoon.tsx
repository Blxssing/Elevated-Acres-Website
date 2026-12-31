import { ButtonLink } from "@/components/Button";
import { whatsappLink } from "@/content/site";

/**
 * Production has no listings until the society supplies real ones (demo listings appear on preview
 * deployments only). Pages that would list plots or places show this instead: no prices, places
 * or availability, just the way to ask.
 */
export function ComingSoon({ what = "Plots" }: { what?: string }) {
  return (
    <div className="rounded-[var(--radius-panel)] border border-line bg-white p-5 sm:p-7">
      <h2 className="type-h3">{what} coming soon</h2>
      <p className="mt-3 max-w-[56ch] text-charcoal-700">
        The society is preparing its listings: plot sizes, prices, title details and payment terms will be published here
        once they are confirmed. Until then, ask on WhatsApp which plots are open and book a site visit.
      </p>
      <ButtonLink
        href={whatsappLink("Hello Elevated Acres, I would like to ask which plots are available.")}
        icon="whatsapp"
        external
        className="mt-6"
      >
        Ask on WhatsApp
      </ButtonLink>
    </div>
  );
}

/**
 * With output: "export", a dynamic route must build at least one page. When production has no
 * listings, the location and project routes build this one slug, which shows ComingSoon and is
 * kept out of search engines.
 */
export const COMING_SOON_SLUG = "coming-soon";

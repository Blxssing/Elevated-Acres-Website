import Link from "next/link";
import { HeaderFrame } from "@/components/HeaderFrame";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { nav, whatsappLink } from "@/content/site";

/**
 * Site navigation.
 * - "solid" (default): ivory bar, sticky.
 * - "overlay": transparent over a full-bleed hero, turning ivory once the page
 *   scrolls. The page must start with a photo hero for its text to stay readable.
 * The phone menu is a native <details>, so it works without JavaScript.
 */
export function SiteHeader({ variant = "solid", skipTo }: { variant?: "solid" | "overlay"; skipTo?: string }) {
  const overlay = variant === "overlay";
  const frame = overlay
    ? "fixed inset-x-0 top-0 z-40 text-ivory-50 transition-colors duration-300 data-[scrolled]:bg-ivory-50/97 data-[scrolled]:text-charcoal-900 data-[scrolled]:shadow-[0_1px_0_var(--color-ivory-200)]"
    : "sticky top-0 z-40 border-b border-ivory-200 bg-ivory-50/95 text-charcoal-900 backdrop-blur supports-[backdrop-filter]:bg-ivory-50/85";

  return (
    <HeaderFrame className={frame}>
      {skipTo && (
        <a
          href={skipTo}
          className="sr-only z-50 rounded-[var(--radius-control)] bg-white px-4 py-3 font-semibold text-charcoal-900 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
        >
          Skip to content
        </a>
      )}
      <div className="container-page flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link
          href="/"
          aria-label="Elevated Acres home"
          className={`shrink-0 ${overlay ? "rounded-[var(--radius-card)] bg-white px-2 py-1" : ""}`}
        >
          <Logo className={`w-auto ${overlay ? "h-12 lg:h-14" : "h-14 mix-blend-multiply lg:h-[68px]"}`} preload />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[0.9375rem] font-semibold tracking-[0.01em]">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-flex min-h-12 items-center after:absolute after:inset-x-0 after:bottom-3 after:h-px after:origin-left after:scale-x-0 after:bg-gold-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink("Hello Elevated Acres, I would like to ask about your land.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-control)] px-4 text-[0.9375rem] font-semibold transition-colors sm:px-5 ${
              overlay
                ? "bg-gold-400 text-forest-950 hover:bg-[#d4b37c]"
                : "bg-brand-green text-white hover:bg-forest-800"
            }`}
          >
            <Icon name="whatsapp" className="size-[1.125rem]" />
            <span>
              <span className="hidden sm:inline">Chat on </span>WhatsApp
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <details className="group lg:hidden">
            <summary
              className={`flex size-12 cursor-pointer list-none items-center justify-center rounded-[var(--radius-control)] border [&::-webkit-details-marker]:hidden ${
                overlay ? "border-ivory-50/40" : "border-ivory-300"
              }`}
            >
              <Icon name="menu" className="size-5 group-open:hidden" />
              <Icon name="close" className="hidden size-5 group-open:block" />
              <span className="sr-only">Menu</span>
            </summary>
            <nav
              aria-label="Main"
              className="absolute inset-x-0 top-full rounded-b-[var(--radius-panel)] border-t border-ivory-200 bg-white text-charcoal-900 shadow-[0_24px_48px_-24px_rgba(40,26,12,0.35)]"
            >
              <ul className="container-page py-4">
                {nav.map((item) => (
                  <li key={item.href} className="border-b border-ivory-200 last:border-0">
                    <a
                      href={item.href}
                      className="flex min-h-14 items-center justify-between font-display text-[1.375rem]"
                    >
                      {item.label}
                      <Icon name="arrowRight" className="size-4 text-gold-700" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </HeaderFrame>
  );
}

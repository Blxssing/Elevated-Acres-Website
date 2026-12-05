import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { nav, whatsappLink } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link href="/" className="shrink-0" aria-label="Elevated Acres home">
          <Logo className="h-[62px] w-auto lg:h-[75px]" preload />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6 font-display text-[1.1875rem] font-semibold">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-ink underline-offset-8 hover:text-brand-green hover:underline">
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
            className="inline-flex min-h-12 items-center gap-2 rounded-[var(--radius-plot)] bg-brand-green px-4 font-display text-[1.125rem] font-semibold text-white hover:bg-green-deep"
          >
            <Icon name="whatsapp" className="size-5" />
            <span>WhatsApp</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          {/* Mobile menu: a native disclosure, so it works with no JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              className="flex size-12 cursor-pointer list-none items-center justify-center rounded-[var(--radius-plot)] border border-line text-ink [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <Icon name="menu" className="size-6 group-open:hidden" />
              <Icon name="close" className="hidden size-6 group-open:block" />
            </summary>
            <nav
              aria-label="Main"
              className="absolute right-0 top-[calc(100%+0.5rem)] w-56 rounded-[var(--radius-plot)] border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(14,42,5,0.35)]"
            >
              <ul className="font-display text-[1.25rem] font-semibold">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="flex min-h-12 items-center rounded-sm px-3 text-ink hover:bg-mist">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

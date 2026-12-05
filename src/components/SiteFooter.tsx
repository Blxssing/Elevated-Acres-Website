import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { Placeholder } from "@/components/Placeholder";
import { nav, site, whatsappLink } from "@/content/site";

/**
 * The site footer on forest-950. With `close`, it becomes the homepage's closing screen
 * (`footer.closing`): the close row first, then the link columns and the legal line, in one
 * .wrap of exactly two children.
 */
export function SiteFooter({ close }: { close?: ReactNode }) {
  if (close) {
    return (
      <footer className="closing on-dark bg-forest-950 text-ivory-50">
        <div className="wrap container-page flex flex-col justify-between gap-10">
          <div>{close}</div>
          <div>
            <FooterColumns compact className="grid gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-6" />
            <p className="type-small mt-6 border-t border-ivory-50/10 pt-6 text-ivory-300">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </div>
      </footer>
    );
  }
  return (
    <footer className="on-dark bg-forest-950 text-ivory-50">
      <FooterColumns className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20" />
      <div className="border-t border-ivory-50/10">
        <p className="container-page type-small py-6 text-ivory-300">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

function FooterColumns({ className, compact = false }: { className: string; compact?: boolean }) {
  return (
    <div className={className}>
      <div className={compact ? "lg:col-span-4" : "lg:col-span-5"}>
        <div className="w-fit rounded-[var(--radius-card)] bg-white p-2">
          <Logo className={`${compact ? "h-12" : "h-16"} w-auto`} />
        </div>
        <p
          className={`max-w-[24ch] font-display leading-tight ${compact ? "mt-4 text-[1.375rem]" : "mt-6 text-[1.75rem]"}`}
        >
          {site.tagline}
        </p>
        {!compact && <p className="type-small mt-3 max-w-[40ch] text-ivory-300">{site.name}</p>}
      </div>

      <nav aria-label="Footer" className="lg:col-span-3">
        {compact ? (
          <h3 className="type-eyebrow text-gold-400">Explore</h3>
        ) : (
          <h2 className="type-eyebrow text-gold-400">Explore</h2>
        )}
        <ul className="mt-4 space-y-1">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="inline-flex min-h-11 items-center text-ivory-300 transition-colors hover:text-ivory-50"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={compact ? "lg:col-span-5" : "lg:col-span-4"}>
        {compact ? (
          <h3 className="type-eyebrow text-gold-400">Contact</h3>
        ) : (
          <h2 className="type-eyebrow text-gold-400">Contact</h2>
        )}
        <ul className="mt-4 space-y-4">
          <li>
            <a
              href={whatsappLink("Hello Elevated Acres, I would like to ask about your land.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-3 hover:text-gold-400"
            >
              <Icon name="whatsapp" className="size-5 text-gold-400" />
              <span>WhatsApp {site.whatsapp.display}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li className="flex gap-3">
            <Icon name="pin" className="mt-1 size-5 shrink-0 text-gold-400" />
            <span className="text-ivory-300">
              {site.office.building}, {site.office.unit}
              <span className="mt-2 block">
                <Placeholder tone="dark">town and opening hours</Placeholder>
              </span>
            </span>
          </li>
          <li>
            <ul className={`flex gap-x-5 gap-y-2 text-ivory-300 ${compact ? "flex-col" : "flex-wrap"}`}>
              {site.social.map((s) => (
                <li key={s.network} className="flex items-center gap-2">
                  <Icon name={s.icon} className="size-4 text-gold-400" />
                  <span>
                    <span className="sr-only">{s.network}: </span>
                    {s.account}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}

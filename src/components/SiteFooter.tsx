import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { Placeholder } from "@/components/Placeholder";
import { nav, site, whatsappLink } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-forest-950 text-ivory-50">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <div className="w-fit rounded-[var(--radius-card)] bg-white p-2">
            <Logo className="h-16 w-auto" />
          </div>
          <p className="mt-6 max-w-[24ch] font-display text-[1.75rem] leading-tight">{site.tagline}</p>
          <p className="type-small mt-3 max-w-[40ch] text-ivory-300">{site.name}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="type-eyebrow text-gold-400">Explore</h2>
          <ul className="mt-4 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 items-center text-ivory-300 transition-colors hover:text-ivory-50">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="type-eyebrow text-gold-400">Contact</h2>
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
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-ivory-300">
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
      <div className="border-t border-ivory-50/10">
        <p className="container-page type-small py-6 text-ivory-300">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

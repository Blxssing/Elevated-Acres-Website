import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { nav, site, whatsappLink } from "@/content/site";

/**
 * The homepage's slim footer, after the reference mockup: the logo and name, the links, then the
 * society's social accounts in round icons. The profile addresses are not confirmed yet, so each
 * account is named beside its icon rather than linked. A second line carries the office, the
 * WhatsApp number and the copyright.
 */
export function HomeFooter() {
  return (
    <footer id="visit" className="lx-footer" aria-labelledby="footer-h">
      <h2 id="footer-h" className="sr-only">
        Contact and links
      </h2>
      <div className="lx-shell">
        <div className="lx-footer__row">
          <Link href="/" aria-label="Elevated Acres home" className="lx-footer__brand">
            <Logo className="h-9 w-auto mix-blend-multiply" />
            <span aria-hidden="true">Elevated Acres</span>
          </Link>
          <nav aria-label="Footer">
            <ul className="lx-footer__links">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="lx-footer__social" aria-label="Social accounts">
            {site.social.map((s) => (
              <li key={s.network}>
                <span className="lx-round" aria-hidden="true">
                  <Icon name={s.icon} className="size-4" />
                </span>
                <span>
                  <span className="sr-only">{s.network}: </span>
                  {s.account}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lx-footer__base">
          <p>
            Office: {site.office.building}, {site.office.unit}. <span data-placeholder="">Town and opening hours: to be confirmed.</span>
          </p>
          <p>
            WhatsApp{" "}
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              {site.whatsapp.display}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}

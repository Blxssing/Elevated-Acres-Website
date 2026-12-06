import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { nav, whatsappLink } from "@/content/site";

const links = nav.filter((n) => n.href !== "/#visit");

/**
 * The homepage's navigation, laid over the hero photograph as in the owner's reference mockup:
 * the logo and name on the left, three links in the middle, an outlined WhatsApp button on the
 * right. It scrolls away with the hero (phones keep the floating WhatsApp button). The phone
 * menu is a native <details>, so it works without JavaScript.
 */
export function HomeHeader() {
  return (
    <header className="lx-nav">
      <a href="#main" className="lx-skip">
        Skip to content
      </a>
      <div className="lx-shell lx-nav__row">
        <Link href="/" aria-label="Elevated Acres home" className="lx-nav__brand">
          <span className="lx-nav__logo">
            <Logo className="h-9 w-auto" preload />
          </span>
          <span className="lx-nav__name" aria-hidden="true">
            Elevated Acres
          </span>
        </Link>

        <nav aria-label="Main" className="lx-nav__links">
          <ul>
            {links.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lx-nav__end">
          <a
            href={whatsappLink("Hello Elevated Acres, I would like to ask about your land.")}
            target="_blank"
            rel="noopener noreferrer"
            className="lx-btn lx-btn--ghost"
          >
            <Icon name="whatsapp" className="size-4" />
            WhatsApp us
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <details className="lx-menu group">
            <summary>
              <Icon name="menu" className="size-5 group-open:hidden" />
              <Icon name="close" className="hidden size-5 group-open:block" />
              <span className="sr-only">Menu</span>
            </summary>
            <nav aria-label="Main" className="lx-menu__panel">
              <ul>
                {nav.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      {item.label}
                      <Icon name="arrowRight" className="size-4" />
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

import { Logo } from "@/components/Logo";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-green-night text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[auto_1fr_auto] md:items-center">
        <div className="w-fit rounded-[var(--radius-plot)] bg-white p-2.5">
          <Logo className="h-[74px] w-auto" />
        </div>
        <p className="font-display text-[1.75rem] font-semibold leading-tight text-gold-light">{site.tagline}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[...nav, { href: "/locations", label: "Locations" }].map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-12 items-center text-white/90 underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-5 text-[0.9375rem] text-white/80 sm:px-6">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}

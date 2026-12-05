import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFab } from "@/components/WhatsAppFab";

/** Skip link, header, main, footer and the WhatsApp button, shared by every page. */
export function PageShell({
  children,
  whatsappMessage,
  header = "solid",
}: {
  children: ReactNode;
  whatsappMessage?: string;
  /** "overlay" for pages that open with a full-bleed dark hero. */
  header?: "solid" | "overlay";
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-[var(--radius-control)] bg-ivory-50 px-4 py-3 font-semibold text-charcoal-900 focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader variant={header} />
      <main id="main">{children}</main>
      <SiteFooter />
      <WhatsAppFab message={whatsappMessage} />
      <Reveal />
    </>
  );
}

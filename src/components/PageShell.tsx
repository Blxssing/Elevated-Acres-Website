import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsAppFab } from "@/components/WhatsAppFab";

/** Skip link, header, main, footer and the WhatsApp button, shared by every page. */
export function PageShell({ children, whatsappMessage }: { children: ReactNode; whatsappMessage?: string }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-white px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <WhatsAppFab message={whatsappMessage} />
    </>
  );
}

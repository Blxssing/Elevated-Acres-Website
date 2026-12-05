import { Icon } from "@/components/Icon";
import { whatsappLink } from "@/content/site";

/** Floating WhatsApp shortcut, mobile only (the header button covers larger screens). */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink("Hello Elevated Acres, I would like to ask about your land.")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-brand-green text-white shadow-[0_10px_24px_-8px_rgba(14,42,5,0.6)] ring-2 ring-white hover:bg-green-deep md:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <Icon name="whatsapp" className="size-7" />
      <span className="sr-only">Chat with us on WhatsApp (opens in a new tab)</span>
    </a>
  );
}

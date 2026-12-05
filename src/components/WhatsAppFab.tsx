import { Icon } from "@/components/Icon";
import { whatsappLink } from "@/content/site";

/** Floating WhatsApp shortcut, phones and tablets (the header button covers desktop). */
const DEFAULT_MESSAGE = "Hello Elevated Acres, I would like to ask about your land.";

export function WhatsAppFab({ message = DEFAULT_MESSAGE }: { message?: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-brand-green text-white shadow-[0_14px_32px_-10px_rgba(11,31,14,0.65)] ring-1 ring-ivory-50/60 transition-colors hover:bg-forest-800 lg:hidden"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <Icon name="whatsapp" className="size-7" />
      <span className="sr-only">Chat with us on WhatsApp (opens in a new tab)</span>
    </a>
  );
}

// Every fact on the site comes from this file. Sources: the society's logo and the
// handwritten notes in assets/client-notes.jpg. Anything not confirmed there is shown on
// the page with the <Placeholder> component, never guessed.

export const site = {
  name: "Elevated Acres Housing Co-op Society",
  shortName: "Elevated Acres",
  tagline: "Your Reputable Land Partners",
  whatsapp: {
    display: "0705 563 546",
    e164: "+254705563546",
    waNumber: "254705563546",
  },
  office: {
    building: "Lydia Arcade",
    unit: "3rd floor, Room 306",
  },
  // Account names as written in the notes. Profile URLs are not confirmed yet, so they are
  // shown as text, not links.
  social: [
    { network: "Facebook", account: "Elevated Acres", icon: "facebook" },
    { network: "Instagram", account: "elevatedacres_ltd", icon: "instagram" },
    { network: "TikTok", account: "Elevated Acres Society", icon: "tiktok" },
  ],
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp.waNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/plots-for-sale", label: "Plots for sale" },
  { href: "/instalment-calculator", label: "Calculator" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#visit", label: "Visit us" },
] as const;

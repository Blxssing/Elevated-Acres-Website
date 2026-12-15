import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.mwariki.title },
  description: "Mwariki C, Nakuru: 50 × 100 ft plots on 11 acres next to Lake Nakuru National Park, 2 km off the tarmac. From Ksh 650,000. Watch the drone film and book a site visit on WhatsApp.",
  alternates: { canonical: "/mwariki-c" },
};

export default function MwarikiCPage() {
  return <SitePage name="mwariki" />;
}

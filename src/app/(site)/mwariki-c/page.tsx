import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.mwariki.title },
  description: "Mwariki C, Nakuru: ready-title 50 × 100 ft plots on 11 acres next to Lake Nakuru National Park, 2 km off the tarmac. Prices, the drone film, site visits and enquiries.",
  alternates: { canonical: "/mwariki-c" },
};

export default function MwarikiCPage() {
  return <SitePage name="mwariki" />;
}

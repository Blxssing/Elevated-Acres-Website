import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.mwariki.title },
  description: "Ready-title plots at Mwariki C, Nakuru: 11 acres next to the national park, 2 km off the tarmac. Prices, site visits and enquiries.",
  alternates: { canonical: "/mwariki-c" },
};

export default function MwarikiCPage() {
  return <SitePage name="mwariki" />;
}

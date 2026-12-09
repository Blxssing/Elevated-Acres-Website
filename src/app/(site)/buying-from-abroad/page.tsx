import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.abroad.title },
  description: "Buy a plot at Bahati Elevated Gardens from abroad: a live video walk of the plot, free site visits for someone you trust, and documents checked before you pay.",
  alternates: { canonical: "/buying-from-abroad" },
};

export default function BuyingFromAbroadPage() {
  return <SitePage name="abroad" />;
}

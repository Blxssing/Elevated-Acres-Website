import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";
import { share } from "../share";

const DESC =
  "Buy a plot at Bahati Elevated Gardens from abroad: a live video walk of the plot, free site visits for someone you trust, and documents checked before you pay.";

export const metadata: Metadata = {
  title: { absolute: pages.abroad.title },
  description: DESC,
  alternates: { canonical: "/buying-from-abroad" },
  ...share("/buying-from-abroad", pages.abroad.title, DESC),
};

export default function BuyingFromAbroadPage() {
  return <SitePage name="abroad" />;
}

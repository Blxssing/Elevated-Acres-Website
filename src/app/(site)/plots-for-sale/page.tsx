import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.plots.title },
  description: "Every plot Elevated Acres has for sale in Nakuru, with prices. Filter by area and budget, then enquire on WhatsApp or call.",
  alternates: { canonical: "/plots-for-sale" },
};

export default function PlotsForSalePage() {
  return <SitePage name="plots" />;
}

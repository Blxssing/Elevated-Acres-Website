import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/plots-for-sale",
  title: pages.plots.title,
  description: "Every plot Elevated Acres has for sale in Nakuru, with prices. Filter by area and budget, then enquire on WhatsApp or call.",
};

export const metadata: Metadata = pageMetadata({ ...page, share: "mwariki" });

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Plots on sale", path: "/plots-for-sale" }],
});

export default function PlotsForSalePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="plots" />
    </>
  );
}

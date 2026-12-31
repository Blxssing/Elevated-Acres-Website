import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/mwariki-c",
  title: pages.mwariki.title,
  description: "Mwariki C, Nakuru: ready-title 50 × 100 ft plots on 11 acres next to Lake Nakuru National Park, 2 km off the tarmac. Prices, drone film and site visits.",
};

export const metadata: Metadata = pageMetadata({ ...page, share: "mwariki" });

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Plots on sale", path: "/plots-for-sale" }, { name: "Mwariki C", path: "/mwariki-c" }],
  place: {
    name: "Mwariki C",
    locality: "Mwariki",
    description: "Ready-title 50 × 100 ft plots on 11 acres next to Lake Nakuru National Park, 2 km off the tarmac, past Mzee Wanyama.",
    images: ["/v2/media/mwariki-hero.jpg", "/v2/media/mwariki-31.jpg"],
  },
});

export default function MwarikiCPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="mwariki" />
    </>
  );
}

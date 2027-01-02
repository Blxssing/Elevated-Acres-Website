import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/buying-from-abroad",
  title: pages.abroad.title,
  description: "Buy a plot at Bahati Elevated Gardens or Mwariki C from abroad: a live video walk, free site visits for someone you trust, and documents checked before you pay.",
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Buying from abroad", path: "/buying-from-abroad" }],
});

export default function BuyingFromAbroadPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="abroad" />
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/bahati-elevated-gardens",
  title: pages.bahati.title,
  description: "Bahati Elevated Gardens: ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project. Book a site visit on WhatsApp.",
};

export const metadata: Metadata = pageMetadata({ ...page, share: "bahati" });

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: "Bahati Elevated Gardens", path: "/bahati-elevated-gardens" }],
  place: {
    name: "Bahati Elevated Gardens",
    locality: "Bahati",
    description: "Ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project. The plots on the highway touch the tarmac.",
    images: ["/v2/media/photo-14.jpg", "/v2/media/bahati-sign-road.jpg"],
  },
});

export default function BahatiPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="bahati" />
    </>
  );
}

import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.bahati.title },
  description: "Bahati Elevated Gardens: ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project. Book a site visit on WhatsApp.",
  alternates: { canonical: "/bahati-elevated-gardens" },
};

export default function BahatiPage() {
  return <SitePage name="bahati" />;
}

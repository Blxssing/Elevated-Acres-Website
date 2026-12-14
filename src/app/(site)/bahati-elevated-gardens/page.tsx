import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";
import { share } from "../share";

const DESC =
  "Bahati Elevated Gardens: ready-title 50 × 100 ft plots on the Nakuru–Nyahururu Highway, opposite the Affordable Housing Project. Book a site visit on WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: pages.bahati.title },
  description: DESC,
  alternates: { canonical: "/bahati-elevated-gardens" },
  ...share("/bahati-elevated-gardens", pages.bahati.title, DESC),
};

export default function BahatiPage() {
  return <SitePage name="bahati" />;
}

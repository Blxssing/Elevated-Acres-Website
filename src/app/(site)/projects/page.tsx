import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/projects",
  title: pages.projects.title,
  description: "Our two land projects in Nakuru: Bahati Elevated Gardens on the Nakuru–Nyahururu Highway and Mwariki C next to Lake Nakuru National Park. Ready titles.",
};

export const metadata: Metadata = pageMetadata({ ...page, share: "bahati" });

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }],
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="projects" />
    </>
  );
}

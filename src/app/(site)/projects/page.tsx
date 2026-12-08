import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = { title: { absolute: pages.projects.title }, alternates: { canonical: "/projects" } };

export default function ProjectsPage() {
  return <SitePage name="projects" />;
}

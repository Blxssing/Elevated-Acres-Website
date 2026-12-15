import type { Metadata } from "next";
import { homeDescription, pageMetadata } from "@/content/seo";
import { SitePage } from "./SitePage";
import { pages } from "./pages.generated";

export const metadata: Metadata = pageMetadata({ path: "/", title: pages.home.title, description: homeDescription });

export default function HomePage() {
  return <SitePage name="home" />;
}

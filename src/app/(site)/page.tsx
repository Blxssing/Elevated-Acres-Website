import type { Metadata } from "next";
import { SitePage } from "./SitePage";
import { pages } from "./pages.generated";

export const metadata: Metadata = { title: { absolute: pages.home.title }, alternates: { canonical: "/" } };

export default function HomePage() {
  return <SitePage name="home" />;
}

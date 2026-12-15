import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { pageJsonLd, pageMetadata } from "@/content/seo";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

const page = {
  path: "/buy-safely",
  title: pages.safe.title,
  description: "Buying land in Kenya? What to ask the seller for, how to run your own official title search, and the warning signs to walk away from before you pay anything.",
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = pageJsonLd({
  ...page,
  crumbs: [{ name: "Home", path: "/" }, { name: "Buy safely", path: "/buy-safely" }],
});

export default function BuySafelyPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <SitePage name="safe" />
    </>
  );
}

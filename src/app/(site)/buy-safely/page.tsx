import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";

export const metadata: Metadata = {
  title: { absolute: pages.safe.title },
  description: "What to ask for, what to check yourself and the warning signs to walk away from when you buy land in Kenya.",
  alternates: { canonical: "/buy-safely" },
};

export default function BuySafelyPage() {
  return <SitePage name="safe" />;
}

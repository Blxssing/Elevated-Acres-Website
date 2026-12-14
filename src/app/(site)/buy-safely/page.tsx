import type { Metadata } from "next";
import { SitePage } from "../SitePage";
import { pages } from "../pages.generated";
import { share } from "../share";

const DESC =
  "What to ask for, what to check yourself and the warning signs to walk away from when you buy land in Kenya.";

export const metadata: Metadata = {
  title: { absolute: pages.safe.title },
  description: DESC,
  alternates: { canonical: "/buy-safely" },
  ...share("/buy-safely", pages.safe.title, DESC),
};

export default function BuySafelyPage() {
  return <SitePage name="safe" />;
}

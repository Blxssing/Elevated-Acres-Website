import type { Metadata } from "next";
import { site } from "@/content/site";

// A page's own openGraph/twitter object replaces the layout's whole object (Next merges metadata
// shallowly), so each page repeats the share image here. Without this, a link to /buy-safely
// shared on WhatsApp shows the home page's text instead of the page's own.
export function share(path: string, title: string, description: string): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} logo` }];
  return {
    openGraph: { type: "website", locale: "en_KE", siteName: site.name, url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

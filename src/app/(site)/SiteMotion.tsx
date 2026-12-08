"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { sheets } from "./pages.generated";
import { initSite } from "./site-motion";

// Starts the approved motion layer once per page load. Pages are plain links (full loads, with
// the cross-document fade), so there is nothing to tear down between routes.
export function SiteMotion() {
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    if (w.__eaInit) return;
    w.__eaInit = true;
    gsap.registerPlugin(ScrollTrigger);
    Object.assign(w, { gsap, ScrollTrigger, Lenis, EA_SHEETS: sheets });
    initSite();
  }, []);
  return null;
}

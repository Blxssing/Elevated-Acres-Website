"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { sheets } from "./pages.generated";
import { initSite } from "./site-motion";
import { initDevun } from "./dv-motion";
import { initSound } from "./site-sound";
import { initPolish } from "./site-polish";
import { initVisit } from "./site-visit";

// Starts the approved motion layer once per page load. Pages are plain links (full loads, with
// the cross-document fade), so there is nothing to tear down between routes.
export function SiteMotion() {
  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    if (w.__eaInit) return;
    w.__eaInit = true;
    gsap.registerPlugin(ScrollTrigger);
    Object.assign(w, { gsap, ScrollTrigger, Lenis, EA_SHEETS: sheets });
    // tap sounds stand apart from the motion layer, so neither can stop the other
    try {
      initSound();
    } catch (err) {
      console.error(err);
    }
    // visit booking: if it fails, the visit links still open WhatsApp directly
    try {
      initVisit();
    } catch (err) {
      console.error(err);
    }
    // micro-interactions are extras: if one fails, the rest of the page carries on
    try {
      initPolish();
    } catch (err) {
      console.error(err);
    }
    try {
      initSite();
      initDevun();
    } catch (err) {
      // If the motion layer fails, show the page as it is: every section visible, scroll unlocked.
      console.error(err);
      const root = document.documentElement;
      root.classList.remove("js");
      root.style.overflow = "";
      document.querySelectorAll<HTMLElement>("[data-intro]").forEach((el) => (el.style.visibility = "hidden"));
      gsap.set("[data-hero-media], [data-line], [data-fade], [data-dv-mark], [data-dv-fade], header", { clearProps: "all" });
    }
  }, []);
  return null;
}

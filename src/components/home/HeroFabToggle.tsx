"use client";

import { useEffect } from "react";

/**
 * Marks the homepage wrapper while the hero is on screen, so the floating WhatsApp button stays
 * out of the way of the hero's own WhatsApp link and card button. Without JavaScript the button
 * simply shows.
 */
export function HeroFabToggle() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".lx");
    const hero = document.querySelector(".lx-hero");
    if (!root || !hero || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => root.toggleAttribute("data-hero-in", e.isIntersecting), {
      rootMargin: "0px 0px -35% 0px",
    });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return null;
}

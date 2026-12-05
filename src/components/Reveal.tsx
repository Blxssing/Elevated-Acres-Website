"use client";

import { useEffect } from "react";

/**
 * Quiet section entrances. Elements marked data-reveal fade and rise 12px the first time
 * they scroll into view. Content is only hidden after this runs (the js-reveal class), so
 * nothing is invisible without JavaScript; reduced motion shows everything at once (CSS).
 * Mount once per page.
 */
export function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-revealed])"));
    // Anything already on screen shows immediately, so above-the-fold content never fades.
    const vh = window.innerHeight;
    const pending = els.filter((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) {
        el.setAttribute("data-revealed", "");
        return false;
      }
      return true;
    });
    root.classList.add("js-reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-revealed", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

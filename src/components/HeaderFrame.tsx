"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The header's outer element. Sets data-scrolled once the page has moved, so the header
 * can switch from transparent (over a hero) to solid forest. Also closes the phone menu
 * (a native <details>) on Escape or after a link inside it is followed.
 */
export function HeaderFrame({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.toggleAttribute("data-scrolled", window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const closeMenu = (focusSummary: boolean) => {
      const menu = el.querySelector<HTMLDetailsElement>("details[open]");
      if (!menu) return;
      menu.open = false;
      if (focusSummary) menu.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("details a")) closeMenu(false);
    };
    document.addEventListener("keydown", onKey);
    el.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
      el.removeEventListener("click", onClick);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={ref} className={className}>
      {children}
    </header>
  );
}

"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

// One listener for every WhatsApp and phone button on the page (they are rendered from several
// places, so there is no single component to wrap). It records which page and which section the
// tap came from, so the owner can see which buttons actually start conversations. No message text
// or personal data is sent.
export function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const kind = href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("tel:") ? "call" : null;
      if (!kind) return;
      const section = a.closest("[id]")?.id || (a.closest("header") ? "header" : a.closest("footer") ? "footer" : "page");
      track(`${kind}_click`, {
        page: location.pathname,
        section,
        label: (a.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 40) || a.getAttribute("aria-label") || "",
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}

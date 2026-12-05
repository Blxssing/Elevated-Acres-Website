// Shared rules for every video on the site (docs/redesign/media-spec.md, "Loading behaviour").

/** Only one video plays at a time: starting one pauses the rest. */
const EVENT = "ea:video-play";

export function announcePlay(video: HTMLVideoElement) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: video }));
}

export function onOtherPlay(video: HTMLVideoElement, pause: () => void) {
  const handler = (e: Event) => {
    if ((e as CustomEvent<HTMLVideoElement>).detail !== video) pause();
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/**
 * Whether a decorative loop may start by itself. No under reduced motion, Save-Data, or a
 * 2G-class connection: the poster stays instead.
 */
export function mayAutoplay() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (conn?.saveData) return false;
  if (conn?.effectiveType && /(^|-)2g$/.test(conn.effectiveType)) return false;
  return true;
}

import type { ReactNode } from "react";

type Tone = "light" | "dark";

const inline: Record<Tone, string> = {
  light: "border-brand-maroon/60 text-brand-maroon bg-ivory-50",
  dark: "border-gold-400/70 text-gold-400 bg-transparent",
};

/**
 * Marks content the society has not supplied yet. Every placeholder renders with the
 * data-placeholder attribute, so they can all be found before launch:
 *   document.querySelectorAll('[data-placeholder]')
 * Never replace a placeholder with an invented listing, price, title status,
 * testimonial or address.
 */
export function Placeholder({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      data-placeholder=""
      className={`inline-flex flex-wrap items-baseline gap-x-1.5 rounded-[var(--radius-control)] border border-dashed px-1.5 py-0.5 text-[0.9375rem] leading-snug ${inline[tone]}`}
    >
      <span className="whitespace-nowrap font-semibold">To confirm:</span>
      <span>{children}</span>
    </span>
  );
}

/** A block-level note explaining why a whole section is placeholder content. */
export function PlaceholderNote({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  return (
    <p
      data-placeholder=""
      className={`rounded-[var(--radius-control)] border border-dashed px-4 py-3 text-[0.9375rem] leading-snug ${inline[tone]}`}
    >
      <span className="font-semibold">Placeholder. </span>
      {children}
    </p>
  );
}

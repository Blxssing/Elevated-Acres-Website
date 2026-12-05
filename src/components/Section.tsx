import type { ReactNode } from "react";

export type SectionTone = "ivory" | "ivory-alt" | "forest" | "forest-deep";

const tones: Record<SectionTone, string> = {
  ivory: "bg-ivory-50 text-charcoal-900",
  "ivory-alt": "bg-ivory-100 text-charcoal-900",
  forest: "on-dark bg-forest-900 text-ivory-50",
  "forest-deep": "on-dark bg-forest-950 text-ivory-50",
};

export const isDark = (tone: SectionTone) => tone === "forest" || tone === "forest-deep";

/** A page section with the standard padding and one of four backgrounds. */
export function Section({
  id,
  tone = "ivory",
  labelledBy,
  className = "",
  children,
}: {
  id?: string;
  tone?: SectionTone;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`section-pad ${tones[tone]} ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Small label above a heading. Gold-700 on ivory, gold-400 on dark. */
export function Eyebrow({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`type-eyebrow flex items-center gap-3 ${dark ? "text-gold-400" : "text-gold-700"} ${className}`}>
      <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-gold-400" : "bg-gold-500"}`} />
      {children}
    </p>
  );
}

/**
 * Eyebrow, heading and an optional intro, with an optional action on the right on wide
 * screens. Pass `id` so the section can be labelled by its heading.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  action,
  dark = false,
  as: H = "h2",
  className = "",
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-8">
        {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
        <H id={id} className={`${H === "h1" ? "type-h1" : "type-h2"} mt-4 max-w-[22ch]`}>
          {title}
        </H>
        {intro && (
          <p className={`type-lead mt-5 max-w-[56ch] ${dark ? "text-ivory-300" : "text-charcoal-700"}`}>{intro}</p>
        )}
      </div>
      {action && <div className="lg:col-span-4 lg:justify-self-end">{action}</div>}
    </div>
  );
}

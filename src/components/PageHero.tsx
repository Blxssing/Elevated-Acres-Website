import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { href?: string; label: string }[];
  children?: ReactNode;
};

/** The green title band at the top of inner pages. */
export function PageHero({ title, lead, crumbs, children }: Props) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-brand-green text-white">
      <ContourBackdrop />
      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 lg:pb-14 lg:pt-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="type-h1 mt-5 max-w-[20ch]">{title}</h1>
        {lead && <p className="type-lead mt-4 max-w-[52ch] text-white/90">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

function ContourBackdrop() {
  return (
    <svg
      viewBox="0 0 600 300"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute inset-y-0 right-0 -z-10 h-full w-full max-w-3xl"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="#fef9b7" strokeOpacity="0.16" strokeWidth="1.25">
        {[40, 75, 110, 145, 180, 215, 250].map((r) => (
          <ellipse key={r} cx="520" cy="150" rx={r * 1.35} ry={r} />
        ))}
      </g>
    </svg>
  );
}

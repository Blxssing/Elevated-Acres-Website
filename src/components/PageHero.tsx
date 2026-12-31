import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContourLines } from "@/components/content";

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { href?: string; label: string }[];
  children?: ReactNode;
};

/** The ivory title band at the top of inner pages. */
export function PageHero({ title, lead, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ivory-100 text-charcoal-900">
      <ContourLines />
      <div className="container-page relative pb-12 pt-8 lg:pb-20 lg:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="type-h1 mt-8 max-w-[20ch] lg:mt-12">{title}</h1>
        {lead && <p className="type-lead mt-5 max-w-[52ch] text-charcoal-700">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

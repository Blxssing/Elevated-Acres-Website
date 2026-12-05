import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContourLines } from "@/components/content";

type Props = {
  title: ReactNode;
  lead?: ReactNode;
  crumbs: { href?: string; label: string }[];
  children?: ReactNode;
};

/** The forest title band at the top of inner pages. */
export function PageHero({ title, lead, crumbs, children }: Props) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest-900 text-ivory-50">
      <ContourLines />
      <div className="container-page relative pb-14 pt-8 lg:pb-24 lg:pt-12">
        <Breadcrumbs items={crumbs} />
        <h1 className="type-h1 mt-8 max-w-[20ch] lg:mt-12">{title}</h1>
        {lead && <p className="type-lead mt-5 max-w-[52ch] text-ivory-300">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

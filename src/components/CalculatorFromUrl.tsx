"use client";

import { useSearchParams } from "next/navigation";
import { InstalmentCalculator, type CalcOption } from "@/components/InstalmentCalculator";

/** Preselects a plot from ?plot=<project-slug>:<size>. Render inside <Suspense>. */
export function CalculatorFromUrl({ options }: { options: CalcOption[] }) {
  const plot = useSearchParams().get("plot") ?? undefined;
  return <InstalmentCalculator key={plot} options={options} initialId={plot} />;
}

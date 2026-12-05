import type { CalcOption } from "@/components/InstalmentCalculator";
import { plotSizeLabel } from "./format";
import type { Project } from "./types";

/** One calculator option per plot size in each project. */
export function calcOptions(projects: Project[], withProjectName = true): CalcOption[] {
  return projects.flatMap((p) =>
    p.plots.map((x) => ({
      id: `${p.slug}:${x.size}`,
      label: withProjectName ? `${p.name}, ${plotSizeLabel[x.size]}` : `${plotSizeLabel[x.size]} (${x.dimensions})`,
      cashPrice: x.cashPrice,
      instalmentPrice: x.instalmentPrice,
      minDeposit: p.paymentPlan.minDeposit,
      maxMonths: p.paymentPlan.maxMonths,
      sample: p.sample,
    })),
  );
}

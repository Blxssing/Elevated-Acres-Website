// Labels and formatting, safe to import from client components (no listing data here).
import type { PlotSize, Project, TitleStatus } from "./types";

export const plotSizeLabel: Record<PlotSize, string> = {
  "eighth-acre": "⅛ acre",
  "quarter-acre": "¼ acre",
  "half-acre": "½ acre",
  "one-acre": "1 acre",
};

export const plotSizeOrder: PlotSize[] = ["eighth-acre", "quarter-acre", "half-acre", "one-acre"];

export const titleStatusLabel: Record<TitleStatus, string> = {
  "ready-title": "Ready title",
  "title-in-process": "Title in process",
  "mother-title-subdivision": "Mother title, subdivision under way",
};

const kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });
export function formatKES(n: number) {
  return `KES ${kes.format(n)}`;
}

/** Lowest cash price across a project's plots. */
export function fromPrice(p: Project) {
  return Math.min(...p.plots.map((x) => x.cashPrice));
}

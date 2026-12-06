// Labels and formatting, safe to import from client components (no listing data here).
import type { Availability, DevelopmentKind, PlotSize, Project, TitleStatus } from "./types";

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

/** Shown wherever a fact the society has not confirmed would go. */
export const TBC = "To be confirmed";

/** Title status label, or "To be confirmed" when the society has not supplied it. */
export const titleLabel = (p: Pick<Project, "titleStatus">) => (p.titleStatus ? titleStatusLabel[p.titleStatus] : TBC);

const kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });
export function formatKES(n: number) {
  return `KES ${kes.format(n)}`;
}

/** Lowest cash price across a project's plots. */
export function fromPrice(p: Project) {
  return Math.min(...p.plots.map((x) => x.cashPrice));
}

export const developmentKindLabel: Record<DevelopmentKind, string> = {
  owned: "Owned by the society",
  managed: "Managed by the society",
  authorised: "Authorised to market",
};

export const availabilityLabel: Record<Availability["status"], string> = {
  available: "Plots available",
  "few-left": "Few plots left",
  "sold-out": "Sold out",
};

const asOf = new Intl.DateTimeFormat("en-KE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** "as of 5 December 2026", from an ISO date. */
export function asOfLabel(isoDate: string) {
  return `as of ${asOf.format(new Date(`${isoDate}T00:00:00Z`))}`;
}

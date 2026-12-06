import type { ReactNode } from "react";
import { ButtonLink } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { Eyebrow } from "@/components/Section";
import { formatKES, plotSizeLabel } from "@/content/listings/format";
import type { Faq, PlotOption } from "@/content/listings/types";
import { whatsappLink } from "@/content/site";

/** Key facts as label and value pairs, e.g. location, title status, plot sizes. */
export function FactList({
  items,
  columns = 2,
  dark = false,
}: {
  items: { label: string; value: ReactNode }[];
  columns?: 1 | 2 | 3;
  dark?: boolean;
}) {
  const cols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  return (
    <dl className={`grid gap-x-10 ${cols}`}>
      {items.map((it) => (
        <div key={it.label} className={`border-t py-4 ${dark ? "border-ivory-50/15" : "border-ivory-200"}`}>
          <dt className={`type-small ${dark ? "text-ivory-300" : "text-charcoal-500"}`}>{it.label}</dt>
          <dd className="mt-1 text-[1.0625rem] font-semibold">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Plot sizes and prices. Prices come only from the listing data; never typed in here. */
export function PriceTable({ plots, caption }: { plots: PlotOption[]; caption: string }) {
  const showAvailable = plots.some((p) => p.available !== undefined);
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-ivory-200 bg-ivory-50">
      <table className="w-full min-w-[34rem] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="type-small border-b border-ivory-200 bg-ivory-100 text-charcoal-700">
            <th scope="col" className="px-5 py-3 font-semibold">Plot size</th>
            <th scope="col" className="px-5 py-3 font-semibold">Dimensions</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">Cash price</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">Instalment price</th>
            {showAvailable && <th scope="col" className="px-5 py-3 text-right font-semibold">Plots left</th>}
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {plots.map((p) => (
            <tr key={p.size} className="border-b border-ivory-200 last:border-0">
              <th scope="row" className="px-5 py-4 font-display text-[1.25rem] font-normal">{plotSizeLabel[p.size]}</th>
              <td className="px-5 py-4 text-charcoal-700">{p.dimensions}</td>
              <td className="px-5 py-4 text-right font-semibold">{formatKES(p.cashPrice)}</td>
              <td className="px-5 py-4 text-right text-charcoal-700">{p.instalmentPrice ? formatKES(p.instalmentPrice) : "To be confirmed"}</td>
              {showAvailable && <td className="px-5 py-4 text-right">{p.available ?? "Ask"}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Features or amenities with a gold tick. Text only; no invented icons per item. */
export function FeatureList({ items, dark = false, columns = 2 }: { items: ReactNode[]; dark?: boolean; columns?: 1 | 2 | 3 }) {
  const cols = { 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" }[columns];
  return (
    <ul className={`grid gap-x-10 gap-y-3 ${cols}`}>
      {items.map((it, i) => (
        <li key={i} className="flex gap-3">
          <Icon name="check" className={`mt-1 size-4 shrink-0 ${dark ? "text-gold-400" : "text-gold-700"}`} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Questions and answers on native <details>: keyboard and screen-reader friendly, no JS. */
export function FaqList({ faqs, dark = false }: { faqs: Faq[]; dark?: boolean }) {
  const line = dark ? "border-ivory-50/15" : "border-ivory-200";
  return (
    <div className={`border-b ${line}`}>
      {faqs.map((f) => (
        <details key={f.question} className={`group border-t ${line}`}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="font-display text-[1.25rem] leading-snug sm:text-[1.375rem]">{f.question}</span>
            <span
              aria-hidden="true"
              className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-open:rotate-45 ${dark ? "border-ivory-50/30 text-gold-400" : "border-ivory-300 text-gold-700"}`}
            >
              <Icon name="plus" className="size-4" />
            </span>
          </summary>
          <p className={`max-w-[68ch] pb-6 pr-12 ${dark ? "text-ivory-300" : "text-charcoal-700"}`}>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing enquiry band: one heading, one line, WhatsApp first. */
export function CtaBand({
  eyebrow = "Talk to us",
  title,
  body,
  message,
  secondary,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  /** Pre-filled WhatsApp message. */
  message: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-forest-900 text-ivory-50">
      <ContourLines />
      <div className="container-page section-pad grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h2 className="type-h1 mt-5 max-w-[18ch]">{title}</h2>
          {body && <p className="type-lead mt-5 max-w-[48ch] text-ivory-300">{body}</p>}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <ButtonLink href={whatsappLink(message)} variant="gold" icon="whatsapp" external>
            Chat on WhatsApp
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} variant="light">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

/** Fine contour lines, the survey motif as line work. Decorative. */
export function ContourLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 400"
      preserveAspectRatio="xMaxYMid slice"
      className={`pointer-events-none absolute inset-0 -z-10 size-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="#c9a56a" strokeOpacity="0.14" strokeWidth="1">
        {[50, 90, 130, 170, 210, 250, 290, 330].map((r) => (
          <ellipse key={r} cx="700" cy="220" rx={r * 1.5} ry={r} />
        ))}
      </g>
    </svg>
  );
}

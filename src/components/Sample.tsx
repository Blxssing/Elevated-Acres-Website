import type { ReactNode } from "react";

/**
 * Marks fictional sample listings. Shown wherever sample data appears, so it is never
 * mistaken for a real project, price or title. Like placeholders, every instance carries
 * data-sample, so none can survive to launch unnoticed:
 *   document.querySelectorAll('[data-sample]')
 */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      data-sample=""
      className={`inline-flex items-center whitespace-nowrap rounded-[var(--radius-control)] bg-brand-maroon px-3 py-1.5 text-[0.75rem] font-semibold leading-none tracking-[0.1em] text-white ${className}`}
    >
      DEMO — NOT A REAL LISTING
    </span>
  );
}

export function SampleBanner({ children }: { children: ReactNode }) {
  return (
    <div data-sample="" className="border-b border-brand-maroon/40 bg-[#f8ebe6]">
      <p className="container-page type-small flex flex-wrap items-center gap-x-3 gap-y-2 py-3 text-brand-maroon">
        <SampleBadge className="shrink-0" />
        <span className="min-w-0">{children}</span>
      </p>
    </div>
  );
}

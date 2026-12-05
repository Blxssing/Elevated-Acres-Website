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
      className={`inline-flex items-center rounded-sm bg-brand-maroon px-2 py-0.5 font-display text-[0.9375rem] font-semibold leading-tight tracking-[0.08em] text-white ${className}`}
    >
      SAMPLE
    </span>
  );
}

export function SampleBanner({ children }: { children: ReactNode }) {
  return (
    <div data-sample="" className="border-b-2 border-brand-maroon bg-[#fbeceb]">
      <p className="mx-auto flex max-w-6xl items-start gap-3 px-4 py-3 text-[0.9375rem] leading-snug text-brand-maroon sm:px-6">
        <SampleBadge className="mt-px shrink-0" />
        <span>{children}</span>
      </p>
    </div>
  );
}

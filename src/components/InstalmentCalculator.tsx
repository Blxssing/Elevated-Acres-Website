"use client";

import { useId, useState } from "react";
import { formatKES } from "@/content/listings/format";

export type CalcOption = {
  id: string;
  label: string;
  cashPrice: number;
  instalmentPrice: number;
  minDeposit: number;
  maxMonths: number;
  sample: boolean;
};

const CUSTOM = "custom";
const CUSTOM_MAX_MONTHS = 36;

type Props = { options: CalcOption[]; initialId?: string; allowCustom?: boolean };

/**
 * Estimates monthly instalments: (instalment price − deposit) ÷ months. No interest is
 * added: the plan's instalment price already carries any difference from the cash price.
 * It is an estimate for planning, not an offer.
 */
export function InstalmentCalculator({ options, initialId, allowCustom = true }: Props) {
  const id = useId();
  const first = options.find((o) => o.id === initialId) ?? options[0];
  const [choice, setChoice] = useState(first?.id ?? CUSTOM);
  const opt = options.find((o) => o.id === choice);

  const [customPrice, setCustomPrice] = useState("500000");
  const [deposit, setDeposit] = useState(String(first?.minDeposit ?? 50_000));
  const [months, setMonths] = useState(String(first?.maxMonths ?? 12));

  const price = opt ? opt.instalmentPrice : Math.max(0, Number(customPrice) || 0);
  const maxMonths = opt ? opt.maxMonths : CUSTOM_MAX_MONTHS;
  const minDeposit = opt ? opt.minDeposit : 0;
  const dep = Math.min(Math.max(0, Number(deposit) || 0), price);
  const n = Math.min(Math.max(1, Number(months) || 1), maxMonths);
  const balance = price - dep;
  const monthly = Math.ceil(balance / n);
  const depositTooLow = dep < minDeposit;

  function pick(next: string) {
    setChoice(next);
    const o = options.find((x) => x.id === next);
    if (o) {
      setDeposit(String(o.minDeposit));
      setMonths(String(o.maxMonths));
    }
  }

  const input =
    "min-h-12 w-full rounded-[var(--radius-plot)] border border-[#a9b99d] bg-white px-3 py-2 text-ink tabular-nums";
  const label = "font-semibold";
  const hint = "text-[0.9375rem] text-muted";

  return (
    <div className="grid overflow-hidden rounded-[var(--radius-plot)] border border-line bg-white lg:grid-cols-[1.15fr_1fr]">
      <div className="grid gap-5 p-5 sm:p-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-plot`} className={label}>
            Plot
          </label>
          <select id={`${id}-plot`} value={choice} onChange={(e) => pick(e.target.value)} className={input}>
            {options.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
                {o.sample ? " (sample)" : ""}
              </option>
            ))}
            {allowCustom && <option value={CUSTOM}>Another price</option>}
          </select>
        </div>

        {!opt && (
          <div className="flex flex-col gap-1.5">
            <label htmlFor={`${id}-price`} className={label}>
              Total price (KES)
            </label>
            <input
              id={`${id}-price`}
              type="number"
              inputMode="numeric"
              min={0}
              step={10000}
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              className={input}
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-dep`} className={label}>
            Deposit (KES)
          </label>
          <input
            id={`${id}-dep`}
            type="number"
            inputMode="numeric"
            min={minDeposit}
            max={price}
            step={5000}
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            aria-describedby={`${id}-dep-hint`}
            aria-invalid={depositTooLow || undefined}
            className={input}
          />
          <p id={`${id}-dep-hint`} className={depositTooLow ? "text-[0.9375rem] font-semibold text-brand-maroon" : hint}>
            {minDeposit ? `The smallest deposit for this plan is ${formatKES(minDeposit)}.` : "Enter what you can pay upfront."}
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-months`} className={label}>
            Pay over <span className="tabular-nums">{n}</span> {n === 1 ? "month" : "months"}
          </label>
          <input
            id={`${id}-months`}
            type="range"
            min={1}
            max={maxMonths}
            value={n}
            onChange={(e) => setMonths(e.target.value)}
            aria-valuetext={`${n} months`}
            className="h-12 w-full accent-brand-green"
          />
          <p className={hint}>Up to {maxMonths} months{opt ? " on this plan" : ""}.</p>
        </div>
      </div>

      <div className="on-dark flex flex-col gap-5 bg-green-deep p-5 text-white sm:p-6" aria-live="polite">
        <div>
          <p className="text-gold-light">Monthly payment</p>
          <p className="font-display text-[2.75rem] font-semibold leading-none tabular-nums">{formatKES(monthly)}</p>
          <p className="mt-1 text-white/80">for {n} {n === 1 ? "month" : "months"}</p>
        </div>
        <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 border-t border-white/20 pt-4 tabular-nums">
          <dt className="text-white/80">Instalment price</dt>
          <dd className="text-right">{formatKES(price)}</dd>
          <dt className="text-white/80">Deposit</dt>
          <dd className="text-right">− {formatKES(dep)}</dd>
          <dt className="text-white/80">Balance to spread</dt>
          <dd className="text-right font-semibold">{formatKES(balance)}</dd>
          {opt && opt.cashPrice < opt.instalmentPrice && (
            <>
              <dt className="text-white/80">Cash price, paid in full</dt>
              <dd className="text-right">{formatKES(opt.cashPrice)}</dd>
            </>
          )}
        </dl>
        <p className="mt-auto text-[0.9375rem] leading-snug text-white/80">
          An estimate for planning only, not an offer. Final prices and payment terms are confirmed in writing by the
          society. {opt?.sample && <strong className="text-gold-light">This plot is SAMPLE data.</strong>}
        </p>
      </div>
    </div>
  );
}

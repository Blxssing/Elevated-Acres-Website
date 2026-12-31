"use client";

import { useId, useState } from "react";
import { ButtonLink } from "@/components/Button";
import { whatsappLink } from "@/content/site";

/**
 * Builds a WhatsApp message asking for a site visit. Nothing is submitted to a server:
 * the button only opens WhatsApp with the message filled in, and the buyer sends it.
 */
export function SiteVisitRequest({ projectName }: { projectName: string }) {
  const id = useId();
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("1");

  const when = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long" })
    : "";
  const message = [
    `Hello Elevated Acres, I would like to book a site visit to ${projectName}.`,
    when && `Preferred date: ${when}.`,
    `People coming: ${people}.`,
  ]
    .filter(Boolean)
    .join(" ");

  const input = "min-h-12 w-full rounded-[var(--radius-input)] border border-[#a9b99d] bg-white px-3 py-2 text-ink";

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-date`} className="font-semibold">
            Preferred date <span className="font-normal text-muted">(optional)</span>
          </label>
          <input id={`${id}-date`} type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-people`} className="font-semibold">
            People coming
          </label>
          <select id={`${id}-people`} value={people} onChange={(e) => setPeople(e.target.value)} className={input}>
            {["1", "2", "3", "4", "5", "6 or more"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
      <ButtonLink href={whatsappLink(message)} icon="whatsapp" external className="w-full sm:w-auto sm:justify-self-start">
        Request a visit on WhatsApp
      </ButtonLink>
      <p className="text-[0.9375rem] text-muted">
        This opens WhatsApp with your request written out. Nothing is sent until you press send there.
      </p>
    </div>
  );
}

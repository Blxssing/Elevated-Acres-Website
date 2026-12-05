import type { Metadata } from "next";
import { Suspense } from "react";
import { InstalmentCalculator } from "@/components/InstalmentCalculator";
import { CalculatorFromUrl } from "@/components/CalculatorFromUrl";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SampleBanner } from "@/components/Sample";
import { getProjects } from "@/content/listings";
import { calcOptions } from "@/content/listings/calc";

export const metadata: Metadata = {
  title: "Instalment calculator",
  description:
    "Estimate the monthly payment for a plot from Elevated Acres Housing Co-op Society: choose a plot, set a deposit and the number of months.",
  alternates: { canonical: "/instalment-calculator" },
};

export default async function CalculatorPage() {
  const projects = await getProjects();
  const options = calcOptions(projects);
  return (
    <PageShell>
      {projects.some((p) => p.sample) && (
        <SampleBanner>The plots in this calculator are fictional sample data. Choose &ldquo;Another price&rdquo; to try your own figures.</SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Instalment calculator" }]}
        title="Instalment calculator"
        lead="Choose a plot or enter a price, set your deposit, and see what you would pay each month."
      />
      <section aria-label="Calculator" className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
          <Suspense fallback={<InstalmentCalculator options={options} />}>
            <CalculatorFromUrl options={options} />
          </Suspense>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ["Cash or instalments", "Paying in full costs the cash price. Paying in instalments costs the instalment price, which is higher."],
              ["How it is worked out", "Monthly payment = (instalment price − deposit) ÷ months, rounded up to the next shilling. No interest is added."],
              ["Confirm in writing", "This is an estimate. The society confirms the final price and payment terms in your sale agreement."],
            ].map(([t, b]) => (
              <div key={t}>
                <h2 className="type-h3 text-ink">{t}</h2>
                <p className="mt-2 text-muted">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

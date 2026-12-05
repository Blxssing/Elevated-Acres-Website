import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { PlotFinder, PlotFinderFromUrl } from "@/components/PlotFinder";
import { SampleBanner } from "@/components/Sample";
import { getLocations, getProjects } from "@/content/listings";

export const metadata: Metadata = {
  title: "Plots for sale",
  description:
    "Plots for sale from Elevated Acres Housing Co-op Society. Filter by location, plot size and budget, then ask about a project on WhatsApp.",
  alternates: { canonical: "/plots-for-sale" },
};

export default async function PlotsForSalePage() {
  const [projects, locations] = await Promise.all([getProjects(), getLocations()]);
  const hasSample = projects.some((p) => p.sample);
  const props = { projects, locations };

  return (
    <PageShell>
      {hasSample && (
        <SampleBanner>
          Every project, place and price below is fictional sample data, there to show how this page will work. The
          society&rsquo;s real listings will replace it.
        </SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Plots for sale" }]}
        title="Plots for sale"
        lead="Choose a location, plot size and budget. Every project lists its price, payment plan and title status."
      />
      <section aria-label="Plots" className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 lg:pb-24">
          <Suspense fallback={<PlotFinder {...props} />}>
            <PlotFinderFromUrl {...props} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}

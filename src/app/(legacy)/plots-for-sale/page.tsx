import type { Metadata } from "next";
import { Suspense } from "react";
import { ComingSoon } from "@/components/ComingSoon";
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
          Demo listings, on preview deployments only. Every project, place and price below is there to show how this page
          will work; the prices are public-market examples, not Elevated Acres offers. Real listings will replace them.
        </SampleBanner>
      )}
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Plots for sale" }]}
        title="Plots for sale"
        lead="Choose a location, plot size and budget. Each project lists its price, and its payment plan and title status once confirmed."
      />
      <section aria-label="Plots" className="bg-mist">
        <div className="container-page pb-16 pt-6 lg:pb-24">
          {projects.length > 0 ? (
            <Suspense fallback={<PlotFinder {...props} />}>
              <PlotFinderFromUrl {...props} />
            </Suspense>
          ) : (
            <div className="pt-6">
              <ComingSoon />
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}

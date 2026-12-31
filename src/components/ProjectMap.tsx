import { ButtonLink } from "@/components/Button";
import { SurveyPlan } from "@/components/SurveyPlan";
import type { Project } from "@/content/listings/types";

/**
 * With real coordinates: a link that opens the location in the visitor's map app (no map
 * script, no API key). Without them, as for sample data: an illustration, clearly labelled,
 * so no real place is implied.
 */
export function ProjectMap({ project }: { project: Project }) {
  const c = project.coordinates;
  return (
    <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line">
      <div className="relative aspect-[16/9] bg-ivory-200">
        <SurveyPlan className="absolute inset-0 h-full w-full" />
        {!c && (
          <p className="absolute inset-x-3 bottom-3 rounded-[var(--radius-input)] bg-white/95 px-3 py-2 text-[0.9375rem] leading-snug text-brand-maroon">
            <strong>Illustration, not a map.</strong> This sample project has no real location. Real projects will show
            their map pin here.
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted">{project.directions}</p>
        {c && (
          <ButtonLink
            href={`https://www.google.com/maps/search/?api=1&query=${c.lat},${c.lng}`}
            variant="outline-green"
            icon="map"
            external
            className="shrink-0"
          >
            Open in Maps
          </ButtonLink>
        )}
      </div>
    </div>
  );
}

// The only way pages read listings. Swap the bodies of these functions for CMS calls later:
// the pages already await them, so they can become network requests without other changes.

import { demoLocations, demoProjects } from "./demo-data";
import type { Location, Project } from "./types";

export type * from "./types";

/**
 * Demo listings are staging content: shown on preview and local builds, never on the
 * production site (Vercel sets VERCEL_ENV=production for builds from main). The production
 * site shows its empty states until the society's real records replace demo-data.ts.
 */
// Cloudflare builds (WORKERS_CI is set there) can be opened by anyone, so they hide samples too.
export const showDemo = process.env.VERCEL_ENV !== "production" && !process.env.WORKERS_CI;

const locations: Location[] = showDemo ? demoLocations : [];
const projects: Project[] = showDemo ? demoProjects : [];

// Launch guard: a production build with LAUNCH=1 refuses to ship sample listings.
if (process.env.LAUNCH === "1" && [...locations, ...projects].some((r) => r.sample)) {
  throw new Error("Sample listings are still in use. Replace src/content/listings/sample-data.ts before launch.");
}

export async function getLocations(): Promise<Location[]> {
  return locations;
}

export async function getLocation(slug: string): Promise<Location | undefined> {
  return locations.find((l) => l.slug === slug);
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return projects.find((p) => p.slug === slug);
}

export async function getProjectsIn(locationSlug: string): Promise<Project[]> {
  return projects.filter((p) => p.location === locationSlug);
}

export * from "./format";

// ─────────────────────────────────────────────────────────────────────────────
// GreenLink — Data loader
//
// Tries to load data/greenlink-clubs.final.json (the future real file).
// Falls back to mock data if the file doesn't exist yet.
// ─────────────────────────────────────────────────────────────────────────────
import type { GreenLinkClub } from "./types";
import mockClubs from "./mock-clubs";

function loadClubs(): GreenLinkClub[] {
  // In a real production build, you would import the final JSON file here.
  // When data/greenlink-clubs.final.json exists, swap this to:
  //   import clubs from "../../data/greenlink-clubs.final.json";
  //   return clubs as GreenLinkClub[];
  return mockClubs;
}

const allClubs: GreenLinkClub[] = loadClubs();

export function getClubs(): GreenLinkClub[] {
  return allClubs;
}

export function getClubBySlug(slug: string): GreenLinkClub | undefined {
  return allClubs.find((c) => c.slug === slug);
}

export function getFeaturedClubs(limit = 6): GreenLinkClub[] {
  const featured = allClubs.filter((c) => c.isFeatured);
  if (featured.length >= limit) return featured.slice(0, limit);
  // pad with non-featured
  const rest = allClubs.filter((c) => !c.isFeatured);
  return [...featured, ...rest].slice(0, limit);
}

export function getBeginnerClubs(limit = 6): GreenLinkClub[] {
  return allClubs
    .filter((c) => c.hasBeginnerCourses === true || c.membershipTypes?.includes("nybörjarkurs"))
    .slice(0, limit);
}

export function getClubsAcceptingMembers(limit = 6): GreenLinkClub[] {
  return allClubs
    .filter((c) => c.waitingListStatus === "ingen" || c.waitingListStatus === "kort")
    .slice(0, limit);
}

export function getRegions(): string[] {
  const regions = allClubs.map((c) => c.region).filter(Boolean) as string[];
  return Array.from(new Set(regions)).sort();
}

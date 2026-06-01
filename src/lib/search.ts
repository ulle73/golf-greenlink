// ─────────────────────────────────────────────────────────────────────────────
// GreenLink — Search, filter and sort logic
// Pure functions — no side effects, no React deps.
// ─────────────────────────────────────────────────────────────────────────────
import type { ClubFilters, GreenLinkClub, SortOption } from "./types";

export function searchClubs(
  clubs: GreenLinkClub[],
  query: string
): GreenLinkClub[] {
  if (!query.trim()) return clubs;
  const q = query.toLowerCase().trim();
  return clubs.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      (c.city ?? "").toLowerCase().includes(q) ||
      (c.region ?? "").toLowerCase().includes(q) ||
      (c.address ?? "").toLowerCase().includes(q)
  );
}

export function filterClubs(
  clubs: GreenLinkClub[],
  filters: ClubFilters
): GreenLinkClub[] {
  return clubs.filter((c) => {
    // Text search
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const matches =
        c.name.toLowerCase().includes(q) ||
        (c.city ?? "").toLowerCase().includes(q) ||
        (c.region ?? "").toLowerCase().includes(q);
      if (!matches) return false;
    }

    // Region
    if (filters.region && c.region !== filters.region) return false;

    // Membership type
    if (filters.membershipType) {
      const types = c.membershipTypes ?? [];
      if (!types.includes(filters.membershipType as never)) return false;
    }

    // Price max
    if (filters.priceMax !== null) {
      if (c.priceFrom == null) return false; // unknown price, exclude
      if (c.priceFrom > filters.priceMax) return false;
    }

    // Beginner friendly
    if (filters.beginnerFriendly && c.hasBeginnerCourses !== true) return false;

    // Family membership
    if (filters.familyMembership && c.hasFamilyMembership !== true) return false;

    // Junior program
    if (filters.juniorProgram && c.hasJuniorProgram !== true) return false;

    // Pay & Play
    if (filters.payAndPlay && c.hasPayAndPlay !== true) return false;

    // No waiting list
    if (filters.noWaitingList) {
      if (c.waitingListStatus !== "ingen" && c.waitingListStatus !== "kort")
        return false;
    }

    // Holes
    if (filters.holes) {
      const clubHoles = String(c.holes ?? "");
      if (clubHoles !== filters.holes) return false;
    }

    return true;
  });
}

export function sortClubs(
  clubs: GreenLinkClub[],
  sort: SortOption
): GreenLinkClub[] {
  const copy = [...clubs];
  switch (sort) {
    case "name_asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name, "sv"));
    case "price_asc":
      return copy.sort((a, b) => {
        const pa = a.priceFrom ?? Infinity;
        const pb = b.priceFrom ?? Infinity;
        return pa - pb;
      });
    case "price_desc":
      return copy.sort((a, b) => {
        const pa = a.priceFrom ?? -Infinity;
        const pb = b.priceFrom ?? -Infinity;
        return pb - pa;
      });
    case "holes_desc":
      return copy.sort((a, b) => {
        const ha = Number(a.holes ?? 0);
        const hb = Number(b.holes ?? 0);
        return hb - ha;
      });
    default:
      return copy;
  }
}

export function applyAllFilters(
  clubs: GreenLinkClub[],
  filters: ClubFilters,
  sort: SortOption
): GreenLinkClub[] {
  const filtered = filterClubs(clubs, filters);
  return sortClubs(filtered, sort);
}

export const defaultFilters: ClubFilters = {
  query: "",
  region: "",
  membershipType: "",
  priceMax: null,
  beginnerFriendly: false,
  familyMembership: false,
  juniorProgram: false,
  payAndPlay: false,
  noWaitingList: false,
  holes: "",
};

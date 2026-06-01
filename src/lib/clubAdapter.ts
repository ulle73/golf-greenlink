import type { GreenLinkClub, MembershipPrice, MembershipType, OpenStatus } from "./types";

// Accepts the scraper outputs and maps them into the frontend GreenLinkClub type.
// Important rule: never invent missing values. Unknown scraped fields stay null/unknown.

type RawClub = Record<string, any>;

function cleanString(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  const cleaned = String(value).replace(/\s
// ─────────────────────────────────────────────────────────────────────────────
// GreenLink — TypeScript types
// Schema designed to match data/greenlink-clubs.final.json exactly.
// All enriched fields are nullable so the UI never breaks on incomplete data.
// ─────────────────────────────────────────────────────────────────────────────

export type DataStatus = "verified" | "unverified" | "claimed" | "unknown";
export type OpenStatus = "open" | "closed" | "seasonal" | "unknown";
export type MembershipType =
  | "fullMedlemskap"
  | "distansMedlemskap"
  | "familjeMedlemskap"
  | "juniorMedlemskap"
  | "greenfeeKort"
  | "payAndPlay"
  | "nybörjarkurs";

export interface GreenFees {
  weekendSenior?: number | null;
  weekendJunior?: number | null;
  weekdaySenior?: number | null;
  weekdayJunior?: number | null;
}

export interface MembershipPrice {
  type: MembershipType | string;
  label: string;
  pricePerYear: number | null;
  notes?: string | null;
}

export interface CourseInfo {
  holes?: string | number | null;
  par?: string | number | null;
  courseRating?: number | null;
  slope?: number | null;
  architect?: string | null;
  yearOpened?: number | null;
  description?: string | null;
}

export interface PracticeFacilities {
  drivingRange?: boolean | null;
  puttingGreen?: boolean | null;
  chippingArea?: boolean | null;
  indoorFacility?: boolean | null;
  lessons?: boolean | null;
  proShop?: boolean | null;
}

export interface ClubImage {
  url: string;
  alt?: string | null;
  caption?: string | null;
  isPrimary?: boolean;
}

// ─── Lead / Interest Request ─────────────────────────────────────────────────

export type GolfLevel =
  | "nybörjare"
  | "harGreenCard"
  | "harHandikapp"
  | "återvändande";

export type InterestedIn =
  | "fullMedlemskap"
  | "distansMedlemskap"
  | "familjeMedlemskap"
  | "juniorMedlemskap"
  | "nybörjarkurs"
  | "vetEj";

export interface Lead {
  id: string;
  clubId: string;
  clubSlug: string;
  name: string;
  email: string;
  phone?: string;
  cityOrPostal?: string;
  golfLevel: GolfLevel;
  interestedIn: InterestedIn;
  message?: string;
  consent: boolean;
  submittedAt: string;
}

// ─── Main Club type ───────────────────────────────────────────────────────────

export interface GreenLinkClub {
  // Identity
  id: string;
  name: string;
  slug: string;

  // Location
  city: string | null;
  region: string | null;
  address?: string | null;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;

  // Contact
  website?: string | null;
  phone?: string | null;
  email?: string | null;

  // Source metadata
  source?: string | null;
  sourceUrl?: string | null;
  dataStatus?: DataStatus | null;
  verifiedByClub?: boolean | null;
  lastCheckedAt?: string | null;

  // Description
  description?: string | null;

  // Open status
  openStatus?: OpenStatus | null;

  // Pricing
  priceFrom?: number | null;
  priceTo?: number | null;
  greenFees?: GreenFees | null;
  membershipPrices?: MembershipPrice[] | null;
  membershipPricesFound?: number[] | null; // raw prices from scraping

  // Course
  holes?: string | number | null;
  par?: string | number | null;
  courseInfo?: CourseInfo | null;

  // Membership features — all nullable (scraped, may be unknown)
  hasMembership?: boolean | null;
  hasBeginnerCourses?: boolean | null;
  hasJuniorProgram?: boolean | null;
  hasFamilyMembership?: boolean | null;
  hasPayAndPlay?: boolean | null;
  membershipTypes?: MembershipType[] | null;

  // Waiting list
  waitingListMention?: string | null;
  waitingListMonths?: number | null;
  waitingListStatus?: "ingen" | "kort" | "medel" | "lång" | "unknown" | null;

  // Facilities
  practiceFacilities?: PracticeFacilities | null;
  hasRestaurant?: boolean | null;
  hasSpa?: boolean | null;
  hasHotel?: boolean | null;

  // Images
  images?: ClubImage[] | null;
  heroImage?: string | null;

  // Business model flags
  isPremium?: boolean | null;
  isSponsored?: boolean | null;
  isFeatured?: boolean | null;
  claimedByClub?: boolean | null;

  // Enrichment metadata
  membershipDataSource?: string | null;
  membershipDataStatus?: DataStatus | null;
  membershipLastCheckedAt?: string | null;
  membershipRelevantSnippets?: string[] | null;
  membershipSourceUrls?: string[] | null;
}

// ─── Directory filter/sort types ──────────────────────────────────────────────

export interface ClubFilters {
  query: string;
  region: string;
  membershipType: string;
  priceMax: number | null;
  beginnerFriendly: boolean;
  familyMembership: boolean;
  juniorProgram: boolean;
  payAndPlay: boolean;
  noWaitingList: boolean;
  holes: string;
}

export type SortOption =
  | "name_asc"
  | "price_asc"
  | "price_desc"
  | "holes_desc";

export interface CompareState {
  clubIds: string[];
}

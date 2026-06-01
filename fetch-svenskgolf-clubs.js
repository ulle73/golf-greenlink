/**
 * GreenLink scraper: Svensk Golf Golfguiden API
 *
 * Hämtar alla golfklubbar från:
 * https://www.svenskgolf.se/wp-json/svenskgolf/v1/clubs/?page=1
 *
 * Output:
 * - data/svenskgolf-clubs.raw.json
 * - data/svenskgolf-clubs.normalized.json
 * - data/svenskgolf-clubs.csv
 * - data/svenskgolf-summary.json
 *
 * Kräver Node 18+ eftersom fetch finns inbyggt.
 */

const fs = require("fs");
const path = require("path");

const API_BASE = "https://www.svenskgolf.se/wp-json/svenskgolf/v1/clubs/";
const OUTPUT_DIR = path.join(process.cwd(), "data");

const RAW_OUTPUT = path.join(OUTPUT_DIR, "svenskgolf-clubs.raw.json");
const NORMALIZED_OUTPUT = path.join(
  OUTPUT_DIR,
  "svenskgolf-clubs.normalized.json",
);
const CSV_OUTPUT = path.join(OUTPUT_DIR, "svenskgolf-clubs.csv");
const SUMMARY_OUTPUT = path.join(OUTPUT_DIR, "svenskgolf-summary.json");

const REQUEST_DELAY_MS = 350;
const MAX_RETRIES = 3;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function ensureOutputDir() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

function cleanString(value) {
  if (value === null || value === undefined) return null;

  const cleaned = String(value)
    .replace(/\r/g, "\n")
    .replace(/\n+/g, "\n")
    .replace(/[ \t]+/g, " ")
    .trim();

  return cleaned.length ? cleaned : null;
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") return null;

  const normalized = String(value)
    .replace(",", ".")
    .replace(/[^\d.-]/g, "")
    .trim();

  if (!normalized) return null;

  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

function normalizeWebsite(value) {
  const website = cleanString(value);
  if (!website) return null;

  if (website.startsWith("http://") || website.startsWith("https://")) {
    return website;
  }

  return `https://${website}`;
}

function normalizeOpenStatus(value) {
  const status = cleanString(value);

  if (!status) return "unknown";

  const lower = status.toLowerCase();

  if (lower === "open") return "open";
  if (lower === "closed") return "closed";
  if (lower === "mixed") return "mixed";

  return status;
}

function parseAddress(address) {
  const cleaned = cleanString(address);

  if (!cleaned) {
    return {
      postalCode: null,
      city: null,
      addressRaw: null,
    };
  }

  // Exempel: "55305, Jönköping"
  const match = cleaned.match(/^(\d{3}\s?\d{2}),?\s*(.+)$/);

  if (!match) {
    return {
      postalCode: null,
      city: null,
      addressRaw: cleaned,
    };
  }

  return {
    postalCode: match[1].replace(/\s/g, ""),
    city: cleanString(match[2]),
    addressRaw: cleaned,
  };
}

function getPriceFrom(club) {
  const prices = [
    club.greenFeeWeekendSenior,
    club.greenFeeWeekendJunior,
    club.greenFeeWeekdaySenior,
    club.greenFeeWeekdayJunior,
  ]
    .map(toNumber)
    .filter((price) => price !== null && price > 0);

  if (!prices.length) return null;

  return Math.min(...prices);
}

function getPriceTo(club) {
  const prices = [
    club.greenFeeWeekendSenior,
    club.greenFeeWeekendJunior,
    club.greenFeeWeekdaySenior,
    club.greenFeeWeekdayJunior,
  ]
    .map(toNumber)
    .filter((price) => price !== null && price > 0);

  if (!prices.length) return null;

  return Math.max(...prices);
}

function normalizeClub(club) {
  const parsedAddress = parseAddress(club.address);

  return {
    id: cleanString(club.id),
    name: cleanString(club.name),
    slug: cleanString(club.slug),

    source: "svenskgolf_golfguiden_api",
    sourceUrl: club.slug
      ? `https://www.svenskgolf.se/golfguiden/${club.slug}/`
      : null,

    districtId: cleanString(club.districtId),

    description: cleanString(club.description),

    openStatus: normalizeOpenStatus(club.openStatus),

    holes: cleanString(club.holes),
    par: cleanString(club.par),

    priceFrom: getPriceFrom(club),
    priceTo: getPriceTo(club),

    greenFees: {
      weekendSenior: toNumber(club.greenFeeWeekendSenior),
      weekendJunior: toNumber(club.greenFeeWeekendJunior),
      weekdaySenior: toNumber(club.greenFeeWeekdaySenior),
      weekdayJunior: toNumber(club.greenFeeWeekdayJunior),
    },

    addressRaw: parsedAddress.addressRaw,
    postalCode: parsedAddress.postalCode,
    city: parsedAddress.city,

    phone: cleanString(club.phone),
    email: cleanString(club.email),
    website: normalizeWebsite(club.website),

    latitude: toNumber(club.latitude),
    longitude: toNumber(club.longitude),

    verifiedByClub: false,
    dataStatus: "unverified",
    lastCheckedAt: new Date().toISOString(),

    raw: club,
  };
}

async function fetchJsonWithRetry(url, retries = MAX_RETRIES) {
  let lastError;

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: "application/json",
          "User-Agent": "GreenLinkResearchBot/1.0 contact: hello@greenlink.se",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;
      console.warn(`Fetch failed attempt ${attempt}/${retries}: ${url}`);
      console.warn(error.message);

      if (attempt < retries) {
        await sleep(1000 * attempt);
      }
    }
  }

  throw lastError;
}

async function fetchPage(pageNumber) {
  const url = `${API_BASE}?page=${pageNumber}`;
  console.log(`Fetching page ${pageNumber}: ${url}`);

  const data = await fetchJsonWithRetry(url);

  if (!data || !Array.isArray(data.results)) {
    throw new Error(`Unexpected API response on page ${pageNumber}`);
  }

  return data;
}

function dedupeByIdAndSlug(clubs) {
  const map = new Map();

  for (const club of clubs) {
    const key = club.id || club.slug || `${club.name}-${club.city}`;

    if (!key) continue;

    if (!map.has(key)) {
      map.set(key, club);
    }
  }

  return Array.from(map.values());
}

function escapeCsv(value) {
  if (value === null || value === undefined) return "";

  const str = String(value);

  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }

  return str;
}

function writeCsv(clubs, filePath) {
  const headers = [
    "id",
    "name",
    "slug",
    "city",
    "postalCode",
    "phone",
    "email",
    "website",
    "openStatus",
    "holes",
    "par",
    "priceFrom",
    "priceTo",
    "weekdaySenior",
    "weekdayJunior",
    "weekendSenior",
    "weekendJunior",
    "latitude",
    "longitude",
    "sourceUrl",
  ];

  const rows = clubs.map((club) => [
    club.id,
    club.name,
    club.slug,
    club.city,
    club.postalCode,
    club.phone,
    club.email,
    club.website,
    club.openStatus,
    club.holes,
    club.par,
    club.priceFrom,
    club.priceTo,
    club.greenFees.weekdaySenior,
    club.greenFees.weekdayJunior,
    club.greenFees.weekendSenior,
    club.greenFees.weekendJunior,
    club.latitude,
    club.longitude,
    club.sourceUrl,
  ]);

  const csv = [
    headers.join(","),
    ...rows.map((row) => row.map(escapeCsv).join(",")),
  ].join("\n");

  fs.writeFileSync(filePath, csv, "utf8");
}

function createSummary(rawClubs, normalizedClubs, apiMeta) {
  const withEmail = normalizedClubs.filter((club) => club.email).length;
  const withPhone = normalizedClubs.filter((club) => club.phone).length;
  const withWebsite = normalizedClubs.filter((club) => club.website).length;
  const withCoordinates = normalizedClubs.filter(
    (club) => club.latitude !== null && club.longitude !== null,
  ).length;
  const withGreenfee = normalizedClubs.filter(
    (club) => club.priceFrom !== null,
  ).length;

  return {
    source: "svenskgolf_golfguiden_api",
    apiBase: API_BASE,
    scrapedAt: new Date().toISOString(),

    apiTotal: apiMeta.total,
    apiTotalPages: apiMeta.total_pages,
    apiPerPage: apiMeta.per_page,

    rawCount: rawClubs.length,
    normalizedCount: normalizedClubs.length,

    quality: {
      withEmail,
      withPhone,
      withWebsite,
      withCoordinates,
      withGreenfee,
    },
  };
}

async function main() {
  ensureOutputDir();

  const firstPage = await fetchPage(1);

  const totalPages = Number(firstPage.total_pages || 1);
  const apiMeta = {
    total: firstPage.total,
    total_pages: firstPage.total_pages,
    per_page: firstPage.per_page,
  };

  console.log(`API says total pages: ${totalPages}`);
  console.log(`API says total clubs: ${firstPage.total}`);

  let rawClubs = [...firstPage.results];

  for (let pageNumber = 2; pageNumber <= totalPages; pageNumber++) {
    await sleep(REQUEST_DELAY_MS);

    const pageData = await fetchPage(pageNumber);
    rawClubs.push(...pageData.results);

    console.log(`Collected ${rawClubs.length}/${firstPage.total || "?"}`);
  }

  const dedupedRaw = dedupeByIdAndSlug(rawClubs);

  const normalizedClubs = dedupedRaw.map(normalizeClub).sort((a, b) => {
    return String(a.name || "").localeCompare(String(b.name || ""), "sv");
  });

  const summary = createSummary(dedupedRaw, normalizedClubs, apiMeta);

  fs.writeFileSync(RAW_OUTPUT, JSON.stringify(dedupedRaw, null, 2), "utf8");
  fs.writeFileSync(
    NORMALIZED_OUTPUT,
    JSON.stringify(normalizedClubs, null, 2),
    "utf8",
  );
  fs.writeFileSync(SUMMARY_OUTPUT, JSON.stringify(summary, null, 2), "utf8");
  writeCsv(normalizedClubs, CSV_OUTPUT);

  console.log("\nDone!");
  console.log(`Raw clubs:        ${RAW_OUTPUT}`);
  console.log(`Normalized clubs: ${NORMALIZED_OUTPUT}`);
  console.log(`CSV:              ${CSV_OUTPUT}`);
  console.log(`Summary:          ${SUMMARY_OUTPUT}`);
  console.log("\nSummary:");
  console.log(summary);
}

main().catch((error) => {
  console.error("Scraper failed:");
  console.error(error);
  process.exit(1);
});

/**
 * GreenLink website enrichment scraper
 *
 * Läser:
 * data/svenskgolf-clubs.normalized.json
 *
 * Besöker klubbarnas egna hemsidor och försöker hitta:
 * - medlemskap
 * - medlemsformer
 * - årsavgifter
 * - köstatus
 * - nybörjarkurser / grönt kort
 * - junior
 * - familj
 * - Pay & Play
 *
 * Output:
 * data/greenlink-clubs.enriched.json
 * data/greenlink-clubs.enrichment-errors.json
 *
 * Kör:
 * node enrich-club-websites.js
 */

const fs = require("fs");
const path = require("path");
const cheerio = require("cheerio");
const { XMLParser } = require("fast-xml-parser");

const INPUT_FILE = path.join(
  process.cwd(),
  "data",
  "svenskgolf-clubs.normalized.json",
);
const OUTPUT_FILE = path.join(
  process.cwd(),
  "data",
  "greenlink-clubs.enriched.json",
);
const ERROR_FILE = path.join(
  process.cwd(),
  "data",
  "greenlink-clubs.enrichment-errors.json",
);

const REQUEST_DELAY_MS = 700;
const MAX_CLUBS = Infinity;
const MAX_RELEVANT_PAGES_PER_CLUB = 12;
const MAX_HOMEPAGE_LINKS_TO_CHECK = 80;
const REQUEST_TIMEOUT_MS = 15000;

const USER_AGENT =
  "GreenLinkResearchBot/1.0 (+research for Swedish golf club membership directory)";

const KEYWORDS = [
  "medlemskap",
  "medlem",
  "medlemmar",
  "bli-medlem",
  "bli_medlem",
  "bli medlem",
  "avgift",
  "avgifter",
  "årsavgift",
  "arsavgift",
  "pris",
  "priser",
  "spelrätt",
  "spelratt",
  "kö",
  "ko",
  "kölista",
  "kolista",
  "väntelista",
  "vantelista",
  "nybörjare",
  "nyborjare",
  "grönt kort",
  "gront kort",
  "green card",
  "junior",
  "familj",
  "familjemedlemskap",
  "pay and play",
  "pay-and-play",
  "payplay",
  "distansmedlem",
  "distansmedlemskap",
  "greenfee-medlem",
  "greenfeemedlem",
];

const NEGATIVE_URL_KEYWORDS = [
  "wp-admin",
  "login",
  "logga-in",
  "cart",
  "checkout",
  "shop",
  "produkt",
  "nyheter",
  "tavling",
  "tävling",
  "resultat",
  "schema",
  "kalender",
  "restaurang",
  "konferens",
  "boende",
  "hotell",
  "bilder",
  "galleri",
  "facebook",
  "instagram",
  "youtube",
  "linkedin",
];

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function cleanText(value) {
  if (value === null || value === undefined) return null;

  const cleaned = String(value)
    .replace(/\u00a0/g, " ")
    .replace(/\r/g, "\n")
    .replace(/\t/g, " ")
    .replace(/[ ]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return cleaned || null;
}

function normalizeUrl(url) {
  if (!url) return null;

  let value = String(url).trim();

  if (!value) return null;

  if (!value.startsWith("http://") && !value.startsWith("https://")) {
    value = `https://${value}`;
  }

  try {
    const parsed = new URL(value);
    parsed.hash = "";
    return parsed.href;
  } catch {
    return null;
  }
}

function sameHostname(urlA, urlB) {
  try {
    const a = new URL(urlA);
    const b = new URL(urlB);

    const hostA = a.hostname.replace(/^www\./, "");
    const hostB = b.hostname.replace(/^www\./, "");

    return hostA === hostB;
  } catch {
    return false;
  }
}

function uniqueUrls(urls) {
  return [...new Set(urls.filter(Boolean))];
}

function urlLooksRelevant(url) {
  const lower = decodeURIComponent(url).toLowerCase();

  if (NEGATIVE_URL_KEYWORDS.some((word) => lower.includes(word))) {
    return false;
  }

  return KEYWORDS.some((word) => lower.includes(word));
}

function scoreUrl(url) {
  const lower = decodeURIComponent(url).toLowerCase();
  let score = 0;

  for (const keyword of KEYWORDS) {
    if (lower.includes(keyword)) score += 10;
  }

  if (lower.includes("medlemskap")) score += 30;
  if (lower.includes("bli-medlem") || lower.includes("bli_medlem")) score += 25;
  if (lower.includes("avgift") || lower.includes("priser")) score += 20;
  if (lower.includes("gront") || lower.includes("grönt")) score += 15;
  if (lower.includes("junior")) score += 10;
  if (lower.includes("familj")) score += 10;

  return score;
}

function scoreText(text) {
  const lower = String(text || "").toLowerCase();
  let score = 0;

  for (const keyword of KEYWORDS) {
    if (lower.includes(keyword)) score += 5;
  }

  if (lower.includes("medlemskap")) score += 30;
  if (lower.includes("årsavgift") || lower.includes("arsavgift")) score += 25;
  if (lower.includes("spelrätt") || lower.includes("spelratt")) score += 20;
  if (lower.includes("grönt kort") || lower.includes("gront kort")) score += 15;
  if (lower.includes("junior")) score += 10;
  if (lower.includes("familj")) score += 10;
  if (lower.includes("pay and play") || lower.includes("pay-and-play"))
    score += 10;

  return score;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept:
          options.accept ||
          "text/html,application/xhtml+xml,application/xml,text/plain,*/*",
        ...(options.headers || {}),
      },
    });

    return response;
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchText(url) {
  const response = await fetchWithTimeout(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`);
  }

  return await response.text();
}

async function tryFetchText(url) {
  try {
    return await fetchText(url);
  } catch {
    return null;
  }
}

async function getRobotsSitemaps(baseUrl) {
  try {
    const origin = new URL(baseUrl).origin;
    const robotsUrl = `${origin}/robots.txt`;

    const robots = await tryFetchText(robotsUrl);
    if (!robots) return [];

    return robots
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => /^sitemap:/i.test(line))
      .map((line) => line.replace(/^sitemap:\s*/i, "").trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function getCandidateSitemaps(baseUrl) {
  const origin = new URL(baseUrl).origin;

  const fromRobots = await getRobotsSitemaps(baseUrl);

  const common = [
    `${origin}/sitemap.xml`,
    `${origin}/sitemap_index.xml`,
    `${origin}/wp-sitemap.xml`,
    `${origin}/page-sitemap.xml`,
    `${origin}/post-sitemap.xml`,
  ];

  return uniqueUrls([...fromRobots, ...common]);
}

function extractUrlsFromSitemapXml(xml, sitemapUrl) {
  const parser = new XMLParser({
    ignoreAttributes: false,
    removeNSPrefix: true,
  });

  const parsed = parser.parse(xml);

  const urls = [];
  const nestedSitemaps = [];

  if (parsed?.urlset?.url) {
    const items = Array.isArray(parsed.urlset.url)
      ? parsed.urlset.url
      : [parsed.urlset.url];

    for (const item of items) {
      if (item.loc) urls.push(String(item.loc).trim());
    }
  }

  if (parsed?.sitemapindex?.sitemap) {
    const items = Array.isArray(parsed.sitemapindex.sitemap)
      ? parsed.sitemapindex.sitemap
      : [parsed.sitemapindex.sitemap];

    for (const item of items) {
      if (item.loc) nestedSitemaps.push(String(item.loc).trim());
    }
  }

  return {
    sitemapUrl,
    urls,
    nestedSitemaps,
  };
}

async function discoverUrlsFromSitemaps(baseUrl) {
  const candidateSitemaps = await getCandidateSitemaps(baseUrl);

  const visitedSitemaps = new Set();
  const sitemapQueue = [...candidateSitemaps];
  const discoveredUrls = [];

  while (sitemapQueue.length > 0 && visitedSitemaps.size < 20) {
    const sitemapUrl = sitemapQueue.shift();

    if (!sitemapUrl || visitedSitemaps.has(sitemapUrl)) continue;
    visitedSitemaps.add(sitemapUrl);

    const xml = await tryFetchText(sitemapUrl);
    if (!xml) continue;

    try {
      const parsed = extractUrlsFromSitemapXml(xml, sitemapUrl);

      discoveredUrls.push(...parsed.urls);

      for (const nested of parsed.nestedSitemaps) {
        if (!visitedSitemaps.has(nested)) {
          sitemapQueue.push(nested);
        }
      }
    } catch {
      // Ignore broken sitemap XML
    }

    await sleep(150);
  }

  const internalUrls = uniqueUrls(discoveredUrls)
    .filter((url) => sameHostname(url, baseUrl))
    .filter(urlLooksRelevant)
    .sort((a, b) => scoreUrl(b) - scoreUrl(a))
    .slice(0, MAX_RELEVANT_PAGES_PER_CLUB);

  return internalUrls;
}

function extractLinksFromHtml(html, pageUrl) {
  const $ = cheerio.load(html);
  const links = [];

  $("a[href]").each((_, element) => {
    const href = $(element).attr("href");
    if (!href) return;

    try {
      const absolute = new URL(href, pageUrl).href;
      links.push(absolute);
    } catch {
      // ignore invalid URL
    }
  });

  return uniqueUrls(links);
}

async function discoverUrlsFromHomepage(baseUrl) {
  const html = await tryFetchText(baseUrl);
  if (!html) return [];

  const links = extractLinksFromHtml(html, baseUrl)
    .filter((url) => sameHostname(url, baseUrl))
    .slice(0, MAX_HOMEPAGE_LINKS_TO_CHECK);

  const relevant = links
    .filter(urlLooksRelevant)
    .sort((a, b) => scoreUrl(b) - scoreUrl(a));

  if (relevant.length) {
    return relevant.slice(0, MAX_RELEVANT_PAGES_PER_CLUB);
  }

  // Fallback: om URL:erna inte avslöjar något, testa att hämta några interna sidor
  // och ranka dem på textinnehåll.
  const scored = [];

  for (const link of links.slice(0, 25)) {
    const pageHtml = await tryFetchText(link);
    if (!pageHtml) continue;

    const text = extractReadableText(pageHtml);
    const score = scoreText(text);

    if (score > 0) {
      scored.push({ url: link, score });
    }

    await sleep(150);
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .map((item) => item.url)
    .slice(0, MAX_RELEVANT_PAGES_PER_CLUB);
}

function extractReadableText(html) {
  const $ = cheerio.load(html);

  $("script, style, noscript, svg, img, iframe, nav, footer").remove();

  const title = cleanText($("title").text()) || "";
  const h1 = cleanText($("h1").first().text()) || "";
  const body = cleanText($("body").text()) || "";

  return cleanText(`${title}\n${h1}\n${body}`) || "";
}

function extractEmails(text) {
  const matches = String(text || "").match(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,
  );
  return uniqueUrls(matches || []);
}

function extractPhones(text) {
  const matches = String(text || "").match(/(?:\+46|0)[0-9][0-9\s\-()]{6,}/g);
  return uniqueUrls(
    (matches || []).map((phone) => phone.replace(/\s+/g, " ").trim()),
  );
}

function extractPrices(text) {
  const normalized = String(text || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ");

  const matches =
    normalized.match(/(?:\d{1,3}(?:[ .]\d{3})+|\d{3,5})\s*(?:kr|sek|:-)/gi) ||
    [];

  return uniqueUrls(
    matches.map((price) =>
      price.replace(/\s+/g, " ").replace(/sek/i, "kr").trim(),
    ),
  );
}

function includesAny(text, keywords) {
  const lower = String(text || "").toLowerCase();
  return keywords.some((keyword) => lower.includes(keyword));
}

function inferBooleanFromText(text, keywords) {
  return includesAny(text, keywords) ? true : null;
}

function extractRelevantSnippets(text) {
  const cleaned = cleanText(text) || "";
  const sentences = cleaned
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => cleanText(s))
    .filter(Boolean);

  return sentences.filter((sentence) => scoreText(sentence) > 0).slice(0, 30);
}

function extractMembershipDataFromText(text) {
  const prices = extractPrices(text);

  const hasMembership = inferBooleanFromText(text, [
    "medlemskap",
    "årsavgift",
    "arsavgift",
    "spelrätt",
    "spelratt",
    "bli medlem",
  ]);

  const hasBeginnerCourses = inferBooleanFromText(text, [
    "grönt kort",
    "gront kort",
    "green card",
    "nybörjarkurs",
    "nyborjarkurs",
    "nybörjare",
    "nyborjare",
  ]);

  const hasJuniorProgram = inferBooleanFromText(text, [
    "junior",
    "juniorträning",
    "juniortraning",
    "knatte",
  ]);

  const hasFamilyMembership = inferBooleanFromText(text, [
    "familjemedlemskap",
    "familj",
    "familje",
  ]);

  const hasPayAndPlay = inferBooleanFromText(text, [
    "pay and play",
    "pay-and-play",
    "pay & play",
    "pay play",
  ]);

  const waitingListMention = inferBooleanFromText(text, [
    "kölista",
    "kolista",
    "väntelista",
    "vantelista",
    "fulltecknat",
    "fullt",
    "ledig medlemsplats",
    "lediga medlemskap",
  ]);

  return {
    hasMembership,
    hasBeginnerCourses,
    hasJuniorProgram,
    hasFamilyMembership,
    hasPayAndPlay,
    waitingListMention,
    pricesFound: prices,
    relevantSnippets: extractRelevantSnippets(text),
  };
}

async function scrapeRelevantPage(url) {
  const html = await fetchText(url);
  const text = extractReadableText(html);
  const extracted = extractMembershipDataFromText(text);

  return {
    url,
    score: scoreText(text) + scoreUrl(url),
    title: (() => {
      const $ = cheerio.load(html);
      return cleanText($("title").text());
    })(),
    textLength: text.length,
    emailsFound: extractEmails(text),
    phonesFound: extractPhones(text),
    ...extracted,
  };
}

function mergeClubEnrichment(pageResults) {
  const allPrices = [];
  const allSnippets = [];
  const sourceUrls = [];

  let hasMembership = null;
  let hasBeginnerCourses = null;
  let hasJuniorProgram = null;
  let hasFamilyMembership = null;
  let hasPayAndPlay = null;
  let waitingListMention = null;

  for (const page of pageResults) {
    sourceUrls.push(page.url);
    allPrices.push(...(page.pricesFound || []));
    allSnippets.push(...(page.relevantSnippets || []));

    if (page.hasMembership === true) hasMembership = true;
    if (page.hasBeginnerCourses === true) hasBeginnerCourses = true;
    if (page.hasJuniorProgram === true) hasJuniorProgram = true;
    if (page.hasFamilyMembership === true) hasFamilyMembership = true;
    if (page.hasPayAndPlay === true) hasPayAndPlay = true;
    if (page.waitingListMention === true) waitingListMention = true;
  }

  return {
    membershipDataSource: "club_website",
    membershipDataStatus: "unverified",
    membershipLastCheckedAt: new Date().toISOString(),

    hasMembership,
    hasBeginnerCourses,
    hasJuniorProgram,
    hasFamilyMembership,
    hasPayAndPlay,
    waitingListMention,

    membershipPricesFound: uniqueUrls(allPrices),
    membershipRelevantSnippets: uniqueUrls(allSnippets).slice(0, 50),
    membershipSourceUrls: uniqueUrls(sourceUrls),
  };
}

async function enrichClub(club) {
  const website = normalizeUrl(club.website);

  if (!website) {
    return {
      ...club,
      websiteEnrichment: {
        status: "skipped_no_website",
        checkedAt: new Date().toISOString(),
      },
    };
  }

  console.log(`\n${club.name}`);
  console.log(`Website: ${website}`);

  let candidateUrls = [];

  try {
    const sitemapUrls = await discoverUrlsFromSitemaps(website);

    if (sitemapUrls.length) {
      console.log(`Found ${sitemapUrls.length} relevant URLs from sitemap`);
      candidateUrls = sitemapUrls;
    } else {
      console.log("No relevant sitemap URLs. Falling back to homepage crawl.");
      candidateUrls = await discoverUrlsFromHomepage(website);
    }

    candidateUrls = uniqueUrls(candidateUrls)
      .filter((url) => sameHostname(url, website))
      .sort((a, b) => scoreUrl(b) - scoreUrl(a))
      .slice(0, MAX_RELEVANT_PAGES_PER_CLUB);

    console.log(`Relevant pages to scrape: ${candidateUrls.length}`);

    const pageResults = [];

    for (const url of candidateUrls) {
      try {
        console.log(`- ${url}`);
        const pageResult = await scrapeRelevantPage(url);

        if (pageResult.score > 0) {
          pageResults.push(pageResult);
        }
      } catch (error) {
        console.warn(`  Failed page: ${error.message}`);
      }

      await sleep(REQUEST_DELAY_MS);
    }

    const merged = mergeClubEnrichment(pageResults);

    return {
      ...club,
      ...merged,
      websiteEnrichment: {
        status: "success",
        checkedAt: new Date().toISOString(),
        website,
        candidateUrlCount: candidateUrls.length,
        scrapedPageCount: pageResults.length,
        pages: pageResults.sort((a, b) => b.score - a.score),
      },
    };
  } catch (error) {
    return {
      ...club,
      websiteEnrichment: {
        status: "failed",
        checkedAt: new Date().toISOString(),
        website,
        error: error.message,
      },
    };
  }
}

async function main() {
  if (!fs.existsSync(INPUT_FILE)) {
    throw new Error(`Missing input file: ${INPUT_FILE}`);
  }

  const clubs = JSON.parse(fs.readFileSync(INPUT_FILE, "utf8"));
  const limitedClubs = clubs.slice(0, MAX_CLUBS);

  const enriched = [];
  const errors = [];

  for (let i = 0; i < limitedClubs.length; i++) {
    const club = limitedClubs[i];

    console.log(`\n[${i + 1}/${limitedClubs.length}] Enriching ${club.name}`);

    try {
      const enrichedClub = await enrichClub(club);
      enriched.push(enrichedClub);

      if (enrichedClub.websiteEnrichment?.status === "failed") {
        errors.push({
          id: club.id,
          name: club.name,
          website: club.website,
          error: enrichedClub.websiteEnrichment.error,
        });
      }
    } catch (error) {
      errors.push({
        id: club.id,
        name: club.name,
        website: club.website,
        error: error.message,
      });

      enriched.push({
        ...club,
        websiteEnrichment: {
          status: "failed",
          checkedAt: new Date().toISOString(),
          error: error.message,
        },
      });
    }

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(enriched, null, 2), "utf8");
    fs.writeFileSync(ERROR_FILE, JSON.stringify(errors, null, 2), "utf8");

    await sleep(REQUEST_DELAY_MS);
  }

  console.log("\nDone!");
  console.log(`Enriched clubs: ${OUTPUT_FILE}`);
  console.log(`Errors:         ${ERROR_FILE}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

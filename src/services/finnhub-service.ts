import { URL } from "url";

export interface FinnhubProfile {
  companyName: string;
  ticker: string;
  industry: string;
  marketCap: number; // In millions
  ceo: string;
  exchange: string;
  country: string;
  website: string;
  logoUrl: string | null;
  price: number | null;
}

// Simple in-memory cache to reduce unnecessary Finnhub API calls
const profileCache = new Map<string, FinnhubProfile>();

/**
 * Parses a domain name from a URL to get the Logo.dev image url
 */
function extractDomain(weburl: string): string | null {
  try {
    if (!weburl) return null;
    const urlString = weburl.startsWith("http") ? weburl : `https://${weburl}`;
    const parsed = new URL(urlString);
    return parsed.hostname.replace("www.", "");
  } catch (error) {
    return null;
  }
}

/**
 * Searches and fetches company details from Finnhub & Logo.dev
 */
export async function getCompanyProfile(companyName: string): Promise<FinnhubProfile | null> {
  const token = process.env.FINNHUB_API_KEY;
  if (!token) {
    console.warn("[Finnhub Service]: API key is missing. Skipping profile lookup.");
    return null;
  }

  const cleanQuery = companyName.trim();
  const cacheKey = cleanQuery.toLowerCase();
  if (profileCache.has(cacheKey)) {
    return profileCache.get(cacheKey)!;
  }

  try {
    let ticker = "";

    // 1. Check if the user query is already a clear stock ticker (e.g., "AAPL", "TSLA", "NVDA")
    const tickerRegex = /^[A-Z]{1,5}$/i;
    if (tickerRegex.test(cleanQuery)) {
      ticker = cleanQuery.toUpperCase();
      console.log(`[Finnhub Service]: Query "${cleanQuery}" identified as direct ticker. Fetching...`);
    } else {
      // 2. Search for the query as is
      console.log(`[Finnhub Service]: Searching symbol for query "${cleanQuery}"...`);
      let searchRes = await fetch(
        `https://finnhub.io/api/v1/search?q=${encodeURIComponent(cleanQuery)}&token=${token}`
      );
      if (!searchRes.ok) throw new Error("Finnhub search failed");
      let searchData = await searchRes.json();

      // 3. Fallback: If no results, try searching by the first word (e.g., "Apple Inc." -> "Apple")
      if ((!searchData.result || searchData.result.length === 0) && cleanQuery.includes(" ")) {
        const firstWord = cleanQuery.split(" ")[0];
        console.log(`[Finnhub Service]: No symbol for "${cleanQuery}". Retrying with first word "${firstWord}"...`);
        searchRes = await fetch(
          `https://finnhub.io/api/v1/search?q=${encodeURIComponent(firstWord)}&token=${token}`
        );
        if (searchRes.ok) {
          searchData = await searchRes.json();
        }
      }

      if (!searchData.result || searchData.result.length === 0) {
        console.warn(`[Finnhub Service]: No symbol could be resolved for query "${companyName}"`);
        return null;
      }

      // Filter results to prefer US listings or stock instruments if possible
      const bestMatch = searchData.result.find((r: any) => r.type === "Common Stock") || searchData.result[0];
      ticker = bestMatch.symbol;
    }

    // 2. Fetch the profile details
    console.log(`[Finnhub Service]: Retrieving profile for resolved ticker "${ticker}"...`);
    const profileRes = await fetch(
      `https://finnhub.io/api/v1/stock/profile2?symbol=${ticker}&token=${token}`
    );
    if (!profileRes.ok) throw new Error(`Finnhub profile fetch failed for ${ticker}`);
    const profileData = await profileRes.json();

    if (!profileData.name) {
      console.warn(`[Finnhub Service]: Empty profile returned for ticker ${ticker}`);
      return null;
    }

    // 3. Fetch Quote / Current stock price
    let currentPrice: number | null = null;
    try {
      const quoteRes = await fetch(
        `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${token}`
      );
      if (quoteRes.ok) {
        const quoteData = await quoteRes.json();
        currentPrice = quoteData.c || null; // 'c' is the current price
      }
    } catch (e) {
      console.error("[Finnhub Quote Fetch Error]:", e);
    }

    // 4. Generate Logo.dev URL based on domain
    const domain = extractDomain(profileData.weburl);
    const logoUrl = domain && process.env.NEXT_PUBLIC_LOGODEV_PUBLISHABLE_KEY
      ? `https://img.logo.dev/${domain}?token=${process.env.NEXT_PUBLIC_LOGODEV_PUBLISHABLE_KEY}`
      : null;

    const profile: FinnhubProfile = {
      companyName: profileData.name || companyName,
      ticker: profileData.ticker || ticker,
      industry: profileData.finnhubIndustry || "General",
      marketCap: profileData.marketCapitalization || 0,
      ceo: "N/A", // Finnhub free profile2 doesn't always contain CEO field, default to N/A
      exchange: profileData.exchange || "Unknown",
      country: profileData.country || "US",
      website: profileData.weburl || "",
      logoUrl,
      price: currentPrice,
    };

    // Store in cache
    profileCache.set(cacheKey, profile);
    return profile;

  } catch (error) {
    console.error("[Finnhub Service Error]:", error);
    return null;
  }
}

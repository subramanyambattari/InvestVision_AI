import { NextRequest, NextResponse } from "next/server";
import { errorResponse, successResponse } from "@/lib/api-response";
import { URL } from "url";

// Cache query suggestions in-memory to minimize Finnhub usage
const suggestionsCache = new Map<string, any>();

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

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
  const token = process.env.FINNHUB_API_KEY;

  if (!query || query.length < 2) {
    return successResponse([]);
  }

  if (!token) {
    return errorResponse("Finnhub API key missing", 500);
  }

  const cacheKey = query.toLowerCase();
  if (suggestionsCache.has(cacheKey)) {
    return successResponse(suggestionsCache.get(cacheKey));
  }

  try {
    // 1. Search symbols matching the query
    const searchRes = await fetch(
      `https://finnhub.io/api/v1/search?q=${encodeURIComponent(query)}&token=${token}`
    );
    if (!searchRes.ok) throw new Error("Finnhub search failed");
    
    const searchData = await searchRes.json();
    if (!searchData.result || searchData.result.length === 0) {
      return successResponse([]);
    }

    // Limit to top 5 results to keep performance high and API usage low
    const topResults = searchData.result
      .filter((item: any) => item.type === "Common Stock" || item.type === "ADR")
      .slice(0, 5);

    // If no stock types, take the first 5 general results
    const resultsToFetch = topResults.length > 0 ? topResults : searchData.result.slice(0, 5);

    // 2. Fetch profiles in parallel to resolve their domain websites (for logos)
    const suggestions = await Promise.all(
      resultsToFetch.map(async (item: any) => {
        try {
          const profileRes = await fetch(
            `https://finnhub.io/api/v1/stock/profile2?symbol=${item.symbol}&token=${token}`
          );
          if (!profileRes.ok) return null;
          
          const profileData = await profileRes.json();
          if (!profileData.name) return null;

          const domain = extractDomain(profileData.weburl);
          const logoUrl = domain && process.env.NEXT_PUBLIC_LOGODEV_PUBLISHABLE_KEY
            ? `https://img.logo.dev/${domain}?token=${process.env.NEXT_PUBLIC_LOGODEV_PUBLISHABLE_KEY}`
            : null;

          return {
            name: profileData.name,
            symbol: item.symbol,
            industry: profileData.finnhubIndustry || "Other",
            logoUrl,
            domain
          };
        } catch (err) {
          return null;
        }
      })
    );

    // Filter out any failed requests
    const filteredSuggestions = suggestions.filter((s) => s !== null);

    suggestionsCache.set(cacheKey, filteredSuggestions);
    return successResponse(filteredSuggestions);

  } catch (error) {
    console.error("[Search Autocomplete API Error]:", error);
    return errorResponse("Failed to fetch suggestions", 500);
  }
}

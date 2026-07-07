/**
 * Interfaces defining the structured output from the Tavily Search API.
 */
export interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

export interface TavilySearchResponse {
  query: string;
  results: TavilySearchResult[];
  responseTime: number;
}

/**
 * Executes a web search using the Tavily API via native Next.js fetch.
 * This function remains completely independent of any specific AI workflow
 * and strictly handles its own API failures.
 * 
 * @param query The search query string
 * @param maxResults Maximum number of results to return (default 5)
 * @returns Structured TavilySearchResponse
 */
export async function performWebSearch(query: string, maxResults: number = 5): Promise<TavilySearchResponse> {
  const apiKey = process.env.TAVILY_API_KEY;

  if (!apiKey || apiKey === "tvly-placeholder-replace-me") {
    throw new Error("TAVILY_API_KEY environment variable is missing or invalid.");
  }

  try {
    const response = await fetch("https://api.tavily.com/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        query: query,
        search_depth: "advanced", // 'advanced' yields better quality results for AI research
        include_answer: false,
        max_results: maxResults,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[Tavily API Error - ${response.status}]:`, errorText);
      throw new Error(`Tavily search failed with status ${response.status}`);
    }

    const data = await response.json();
    
    return {
      query: data.query,
      results: data.results.map((r: any) => ({
        title: r.title,
        url: r.url,
        content: r.content,
        score: r.score,
      })),
      responseTime: data.responseTime,
    };
  } catch (error) {
    console.error("[Search Service Exception]:", error);
    // Rethrow a sanitized error for the upstream handler
    throw new Error("Failed to execute web search. Please verify your network connection and API key.");
  }
}

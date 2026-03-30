import { NextRequest, NextResponse } from "next/server";

const YOUTUBE_SEARCH_URL = "https://www.googleapis.com/youtube/v3/search";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();
  const maxResultsRaw = request.nextUrl.searchParams.get("maxResults") ?? "10";

  if (!query) {
    return NextResponse.json({ error: "Missing query parameter: q" }, { status: 400 });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing YOUTUBE_API_KEY" },
      { status: 500 },
    );
  }

  const maxResults = Number.parseInt(maxResultsRaw, 10);
  const safeMaxResults = Number.isNaN(maxResults)
    ? 10
    : Math.min(Math.max(maxResults, 1), 25);

  const url = new URL(YOUTUBE_SEARCH_URL);
  url.searchParams.set("part", "snippet");
  url.searchParams.set("type", "video");
  url.searchParams.set("q", query);
  url.searchParams.set("maxResults", String(safeMaxResults));
  url.searchParams.set("key", apiKey);

  try {
    const response = await fetch(url.toString(), { cache: "no-store" });
    const payload = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: "YouTube API request failed", details: payload },
        { status: response.status },
      );
    }

    return NextResponse.json(payload, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to reach YouTube API",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 502 },
    );
  }
}

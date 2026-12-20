import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { fetchAllRssNews, fetchRssByCategory } from "@/lib/rss";
import { getNews } from "@/lib/news";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawCategory = (searchParams.get("category") || "").toLowerCase();
  const validCategories = siteConfig.categories.map((c) => c.key);
  const category = validCategories.includes(rawCategory) ? rawCategory : null;

  try {
    const liveArticles = category
      ? await fetchRssByCategory(category, 12)
      : await fetchAllRssNews(8);

    if (liveArticles.length > 0) {
      return NextResponse.json({
        source: "rss",
        count: liveArticles.length,
        articles: liveArticles,
      });
    }
  } catch {
    return NextResponse.json({
      source: "mock-fallback",
      articles: await getNews(category),
    });
  }

  const fallbackArticles = await getNews(category);
  return NextResponse.json({
    source: "mock-fallback",
    count: fallbackArticles.length,
    articles: fallbackArticles,
  });
}

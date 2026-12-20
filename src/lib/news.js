import mockNews from "@/data/mockNews.json";
import { siteConfig } from "@/config/site";
import { runtimeConfig } from "@/lib/config";
import { fetchAllRssNews, fetchRssByCategory } from "@/lib/rss";

export function normalizeArticle(raw) {
  return {
    id: String(raw?.id ?? ""),
    title: String(raw?.title ?? "").trim(),
    summary: String(raw?.summary ?? "").trim(),
    imageUrl: raw?.imageUrl || "",
    source: String(raw?.source ?? "Unknown").trim(),
    publishedAt: raw?.publishedAt || "",
    url: raw?.url || "",
    category: String(raw?.category ?? "india").toLowerCase(),
    ...(raw?.tag ? { tag: String(raw.tag) } : {}),
  };
}

function sortByLatest(list) {
  return [...list].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

function getMockNews(category) {
  const normalized = mockNews.map(normalizeArticle);
  const filtered = category
    ? normalized.filter((item) => item.category === category.toLowerCase())
    : normalized;
  return sortByLatest(filtered);
}

export async function getNews(category) {
  if (runtimeConfig.dataMode === "rss") {
    const rawRss = category
      ? await fetchRssByCategory(category.toLowerCase(), 48)
      : await fetchAllRssNews(8);

    if (rawRss.length > 0) {
      return rawRss.map(normalizeArticle);
    }
  }

  return getMockNews(category);
}

export async function getLatestHighlights(limitPerCategory = 3) {
  const grouped = {};
  const results = await Promise.all(
    siteConfig.categories.map(async (cat) => {
      const items = await getNews(cat.key);
      return [cat.key, items.slice(0, limitPerCategory)];
    })
  );

  for (const [key, items] of results) {
    grouped[key] = items;
  }

  return grouped;
}

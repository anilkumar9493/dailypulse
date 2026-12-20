const DEFAULT_FEEDS = {
  india: [
    {
      source: "The Hindu",
      url:
        process.env.RSS_FEED_INDIA ||
        "https://www.thehindu.com/news/national/feeder/default.rss",
      priority: 1,
      tag: "National",
    },
  ],
  politics: [
    {
      source: "The Hindu · AP",
      url:
        process.env.RSS_FEED_POLITICS_AP ||
        "https://www.thehindu.com/news/national/andhra-pradesh/feeder/default.rss",
      priority: 1,
      tag: "Andhra Pradesh",
    },
    {
      source: "The Hindu · Telangana",
      url:
        process.env.RSS_FEED_POLITICS_TS ||
        "https://www.thehindu.com/news/national/telangana/feeder/default.rss",
      priority: 1,
      tag: "Telangana",
    },
    {
      source: "The Hindu · Karnataka",
      url:
        process.env.RSS_FEED_POLITICS_KA ||
        "https://www.thehindu.com/news/national/karnataka/feeder/default.rss",
      priority: 2,
      tag: "Karnataka",
    },
    {
      source: "The Hindu · Tamil Nadu",
      url:
        process.env.RSS_FEED_POLITICS_TN ||
        "https://www.thehindu.com/news/national/tamil-nadu/feeder/default.rss",
      priority: 2,
      tag: "Tamil Nadu",
    },
    {
      source: "The Hindu · Kerala",
      url:
        process.env.RSS_FEED_POLITICS_KL ||
        "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
      priority: 2,
      tag: "Kerala",
    },
    {
      source: "Times of India",
      url:
        process.env.RSS_FEED_POLITICS ||
        "https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms",
      priority: 3,
      tag: "National",
    },
  ],
  movies: [
    {
      source: "123Telugu",
      url:
        process.env.RSS_FEED_MOVIES_TELUGU ||
        "https://www.123telugu.com/feed",
      priority: 1,
      tag: "Telugu",
    },
    {
      source: "Kollywood News",
      url:
        process.env.RSS_FEED_MOVIES_TAMIL ||
        "https://news.google.com/rss/search?q=Tamil+movies+OR+Kollywood&hl=en-IN&gl=IN&ceid=IN:en",
      priority: 2,
      tag: "Tamil",
    },
    {
      source: "Mollywood News",
      url:
        process.env.RSS_FEED_MOVIES_MALAYALAM ||
        "https://news.google.com/rss/search?q=Malayalam+movies+OR+Mollywood&hl=en-IN&gl=IN&ceid=IN:en",
      priority: 2,
      tag: "Malayalam",
    },
    {
      source: "Sandalwood News",
      url:
        process.env.RSS_FEED_MOVIES_KANNADA ||
        "https://news.google.com/rss/search?q=Kannada+movies+OR+Sandalwood&hl=en-IN&gl=IN&ceid=IN:en",
      priority: 2,
      tag: "Kannada",
    },
    {
      source: "Bollywood Hungama",
      url:
        process.env.RSS_FEED_MOVIES_HINDI ||
        "https://www.bollywoodhungama.com/rss/news.xml",
      priority: 3,
      tag: "Hindi",
    },
    {
      source: "The Hindu Cinema",
      url:
        process.env.RSS_FEED_MOVIES ||
        "https://www.thehindu.com/entertainment/movies/feeder/default.rss",
      priority: 4,
      tag: "Other",
    },
  ],
  tech: [
    {
      source: "Gadgets 360",
      url:
        process.env.RSS_FEED_TECH ||
        "https://feeds.feedburner.com/gadgets360-latest",
      priority: 1,
      tag: "Gadgets & Mobile",
    },
    {
      source: "TechCrunch AI",
      url:
        process.env.RSS_FEED_TECH_AI ||
        "https://techcrunch.com/category/artificial-intelligence/feed/",
      priority: 1,
      tag: "AI",
    },
    {
      source: "DEV Community",
      url:
        process.env.RSS_FEED_TECH_DEV ||
        "https://dev.to/feed",
      priority: 2,
      tag: "Software Dev",
    },
    {
      source: "freeCodeCamp",
      url:
        process.env.RSS_FEED_TECH_FCC ||
        "https://www.freecodecamp.org/news/rss/",
      priority: 2,
      tag: "Software Dev",
    },
    {
      source: "TechCrunch Startups",
      url:
        process.env.RSS_FEED_TECH_STARTUPS ||
        "https://techcrunch.com/category/startups/feed/",
      priority: 3,
      tag: "Startups",
    },
  ],
};

function stripHtml(text = "") {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#8217;|&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;|&#8212;/g, "-")
    .replace(/&#8230;/g, "...")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block, tagName) {
  const regex = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)</${tagName}>`, "i");
  const match = block.match(regex);
  return match ? match[1] : "";
}

function extractImageUrl(block, rawDescription) {
  const mediaMatch = block.match(
    /<(?:media:content|media:thumbnail|enclosure)[^>]+url=["']([^"']+)["']/i
  );
  if (mediaMatch) return mediaMatch[1];

  const imgMatch = rawDescription.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch) return imgMatch[1];

  const contentEncoded = extractTag(block, "content:encoded");
  const contentImgMatch = contentEncoded.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (contentImgMatch) return contentImgMatch[1];

  return "";
}

function parseRssItems(xml, category, defaultSource, priority, tag, limit = 10) {
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];

  return itemMatches
    .slice(0, limit)
    .map((itemXml, index) => {
      const rawTitle = extractTag(itemXml, "title");
      const rawLink = extractTag(itemXml, "link");
      const rawDescription = extractTag(itemXml, "description");
      const rawPubDate = extractTag(itemXml, "pubDate");
      const rawGuid = extractTag(itemXml, "guid");

      const title = stripHtml(rawTitle);
      const summary = stripHtml(rawDescription).slice(0, 220);
      const url = stripHtml(rawLink);
      const imageUrl = extractImageUrl(itemXml, rawDescription);

      let publishedAt = "";
      if (rawPubDate) {
        const parsed = new Date(stripHtml(rawPubDate));
        if (!Number.isNaN(parsed.getTime())) {
          publishedAt = parsed.toISOString();
        }
      }

      return {
        id: `${category}-${tag}-${stripHtml(rawGuid) || index}`,
        title,
        summary: summary || title,
        imageUrl,
        source: defaultSource,
        publishedAt,
        url,
        category,
        tag,
        _priority: priority,
      };
    })
    .filter((item) => item.title && item.url);
}

async function fetchSingleFeed(feed, category, limit) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(feed.url, {
      signal: controller.signal,
      next: { revalidate: 1800 },
      headers: {
        "User-Agent": "DailyPulse/1.0 (+https://vercel.app)",
      },
    });

    if (!response.ok) return [];
    const xml = await response.text();
    return parseRssItems(xml, category, feed.source, feed.priority, feed.tag, limit);
  } catch {
    return [];
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchRssByCategory(category, limit = 30) {
  const feeds = DEFAULT_FEEDS[category];
  if (!feeds || !feeds.length) return [];

  const perFeedLimit = Math.max(6, Math.ceil(limit / feeds.length) + 1);
  const results = await Promise.all(
    feeds.map((feed) => fetchSingleFeed(feed, category, perFeedLimit))
  );

  const seen = new Set();
  const merged = results
    .flat()
    .filter((item) => {
      const key = item.title.toLowerCase().slice(0, 60);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      if (a._priority !== b._priority) {
        return a._priority - b._priority;
      }
      return (
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    })
    .slice(0, limit)
    .map(({ _priority, ...clean }) => clean);

  return merged;
}

export async function fetchAllRssNews(limitPerCategory = 10) {
  const categories = Object.keys(DEFAULT_FEEDS);
  const results = await Promise.all(
    categories.map((cat) => fetchRssByCategory(cat, limitPerCategory))
  );
  return results.flat();
}

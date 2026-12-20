import { getDictionary } from "@/i18n";
import { getNews } from "@/lib/news";
import { CategoryFeedClient } from "@/components/news/CategoryFeedClient";

export const metadata = {
  title: "Tech News — DailyPulse",
};

const TECH_FILTERS = [
  "All Topics",
  "Gadgets & Mobile",
  "AI",
  "Software Dev",
  "Startups",
];

export default async function TechPage() {
  const dict = getDictionary();
  const articles = await getNews("tech");

  return (
    <CategoryFeedClient
      categoryKey="tech"
      title={dict.nav.tech}
      subtitle="Gadgets, AI, Software Development & Startups."
      articles={articles}
      filterOptions={TECH_FILTERS}
    />
  );
}

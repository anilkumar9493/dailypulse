import { getDictionary } from "@/i18n";
import { getNews } from "@/lib/news";
import { CategoryFeedClient } from "@/components/news/CategoryFeedClient";

export const metadata = {
  title: "India Politics — DailyPulse",
};

const POLITICS_FILTERS = [
  "All States",
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "National",
];

export default async function PoliticsPage() {
  const dict = getDictionary();
  const articles = await getNews("politics");

  return (
    <CategoryFeedClient
      categoryKey="politics"
      title={dict.nav.politics}
      subtitle="Andhra Pradesh & Telangana first, plus regional and national updates."
      articles={articles}
      filterOptions={POLITICS_FILTERS}
    />
  );
}

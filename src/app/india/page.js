import { getDictionary } from "@/i18n";
import { getNews } from "@/lib/news";
import { CategoryFeedClient } from "@/components/news/CategoryFeedClient";

export const metadata = {
  title: "India News — DailyPulse",
};

export default async function IndiaPage() {
  const dict = getDictionary();
  const articles = await getNews("india");

  return (
    <CategoryFeedClient
      categoryKey="india"
      title={dict.nav.india}
      subtitle="Top national headlines across infrastructure, weather, and economy."
      articles={articles}
    />
  );
}

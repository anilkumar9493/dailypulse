import { getDictionary } from "@/i18n";
import { getNews } from "@/lib/news";
import { getOttPlatforms, getWeeklyOttReleases } from "@/lib/ott";
import { CategoryFeedClient } from "@/components/news/CategoryFeedClient";

export const metadata = {
  title: "Movies — DailyPulse",
};

const MOVIE_FILTERS = [
  "All Languages",
  "Telugu",
  "Tamil",
  "Malayalam",
  "Kannada",
  "Hindi",
  "Other",
];

export default async function MoviesPage() {
  const dict = getDictionary();
  const [articles, ottReleases] = await Promise.all([
    getNews("movies"),
    getWeeklyOttReleases(),
  ]);
  const platforms = getOttPlatforms(ottReleases);

  return (
    <CategoryFeedClient
      categoryKey="movies"
      title={dict.nav.movies}
      subtitle="South Indian cinema first (Telugu, Tamil, Malayalam, Kannada), then Hindi & other."
      articles={articles}
      ottReleases={ottReleases}
      ottPlatforms={platforms}
      filterOptions={MOVIE_FILTERS}
    />
  );
}

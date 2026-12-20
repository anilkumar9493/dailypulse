import { NewsCard } from "@/components/news/NewsCard";
import { EmptyState } from "@/components/common/EmptyState";
import { getDictionary } from "@/i18n";

export function NewsGrid({ articles = [], onBookmarkChange }) {
  const dict = getDictionary();

  if (!articles.length) {
    return (
      <EmptyState
        title={dict.news.noArticlesTitle}
        description={dict.news.noArticlesDesc}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {articles.map((article) => (
        <NewsCard
          key={article.id}
          article={article}
          onBookmarkChange={onBookmarkChange}
        />
      ))}
    </div>
  );
}

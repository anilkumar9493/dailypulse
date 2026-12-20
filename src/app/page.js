import { siteConfig } from "@/config/site";
import { getLatestHighlights } from "@/lib/news";
import { CategorySliderRow } from "@/components/news/CategorySliderRow";

export default async function HomePage() {
  const highlights = await getLatestHighlights(8);

  return (
    <div className="space-y-8">
      {siteConfig.categories.map((category) => (
        <CategorySliderRow
          key={category.key}
          category={category.key}
          labelKey={category.labelKey}
          href={category.href}
          articles={highlights[category.key] || []}
        />
      ))}
    </div>
  );
}

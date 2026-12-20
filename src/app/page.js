import { siteConfig } from "@/config/site";
import { getLatestHighlights } from "@/lib/news";
import { HeroSection } from "@/components/news/HeroSection";
import { CategorySliderRow } from "@/components/news/CategorySliderRow";

export default async function HomePage() {
  const highlights = await getLatestHighlights(8);

  const indiaList = highlights.india || [];
  const leadStory =
    indiaList[0] ||
    siteConfig.categories.map((cat) => (highlights[cat.key] || [])[0]).find(Boolean) ||
    null;

  const sideStories = siteConfig.categories
    .map((cat) => {
      const list = highlights[cat.key] || [];
      return list.find((item) => item.id !== leadStory?.id) || null;
    })
    .filter(Boolean)
    .slice(0, 4);

  const usedIds = new Set([
    ...(leadStory ? [leadStory.id] : []),
    ...sideStories.map((item) => item.id),
  ]);

  return (
    <div className="space-y-12">
      <HeroSection leadStory={leadStory} sideStories={sideStories} />

      {siteConfig.categories.map((category) => {
        const remaining = (highlights[category.key] || []).filter(
          (item) => !usedIds.has(item.id)
        );
        return (
          <CategorySliderRow
            key={category.key}
            category={category.key}
            labelKey={category.labelKey}
            href={category.href}
            articles={remaining.length > 0 ? remaining : highlights[category.key] || []}
          />
        );
      })}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { SafeImage } from "@/components/common/SafeImage";

function formatShortDate(isoString) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

export function CategorySliderRow({ category, labelKey, href, articles = [] }) {
  const { t, dict } = useLanguage();
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const timer = window.setTimeout(updateScrollState, 80);
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [articles, updateScrollState]);

  if (!articles.length) return null;

  const handleScroll = (direction) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-mist dark:bg-mist dark:text-navy">
            <CategoryIcon name={category} className="h-3.5 w-3.5" />
          </span>
          <h2 className="text-base font-bold tracking-tight text-navy sm:text-lg dark:text-white">
            {t(labelKey)}
          </h2>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1 text-xs font-semibold text-steel transition hover:text-navy dark:text-slate-soft dark:hover:text-mist"
        >
          {dict.home.viewAll}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll(-1)}
            aria-label={`Scroll ${category} left`}
            className="absolute -left-2.5 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-soft/50 bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:bg-mist sm:inline-flex dark:border-steel/60 dark:bg-navy/95 dark:text-mist dark:hover:bg-steel/40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-1"
        >
          {articles.map((story) => (
            <a
              key={story.id}
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-64 shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-soft/40 bg-white text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-steel/55 hover:shadow-md sm:w-72 dark:border-steel/40 dark:bg-navy"
            >
              <div className="h-36 w-full overflow-hidden bg-mist dark:bg-navy-deep">
                <SafeImage
                  src={story.imageUrl}
                  alt={story.title}
                  category={story.category}
                  label={story.source}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-3.5">
                <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate font-semibold text-steel dark:text-slate-soft">
                    {story.source}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-slate-soft">
                    <Clock className="h-3 w-3" />
                    {formatShortDate(story.publishedAt)}
                  </span>
                </div>
                <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-navy transition group-hover:text-steel dark:text-mist dark:group-hover:text-white">
                  {story.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll(1)}
            aria-label={`Scroll ${category} right`}
            className="absolute -right-2.5 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-soft/50 bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:bg-mist sm:inline-flex dark:border-steel/60 dark:bg-navy/95 dark:text-mist dark:hover:bg-steel/40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}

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
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-mist pb-2.5 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/10 text-accent dark:bg-emerald-400/15 dark:text-emerald-300">
            <CategoryIcon name={category} className="h-3.5 w-3.5" />
          </span>
          <h2 className="text-[17px] font-bold tracking-tight text-navy sm:text-[19px] dark:text-white">
            {t(labelKey)}
          </h2>
        </div>

        <Link
          href={href}
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent transition hover:opacity-80 dark:text-emerald-400"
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
            className="absolute -left-2.5 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-mist bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:border-slate-soft hover:bg-mist-light sm:inline-flex dark:border-white/15 dark:bg-navy/95 dark:text-mist dark:hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex gap-5 overflow-x-auto scroll-smooth pb-1"
        >
          {articles.map((story) => (
            <a
              key={story.id}
              href={story.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-72 shrink-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-mist bg-white text-left transition duration-200 hover:-translate-y-0.5 hover:border-slate-soft/70 hover:shadow-[0_10px_28px_-14px_rgba(15,23,42,0.16)] sm:w-80 dark:border-white/10 dark:bg-navy"
            >
              <div className="h-40 w-full overflow-hidden bg-mist dark:bg-navy-deep">
                <SafeImage
                  src={story.imageUrl}
                  alt={story.title}
                  category={story.category}
                  label={story.source}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate font-semibold text-steel dark:text-slate-soft">
                    {story.source}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-slate-soft">
                    <Clock className="h-3 w-3" />
                    {formatShortDate(story.publishedAt)}
                  </span>
                </div>
                <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-navy transition group-hover:text-accent dark:text-mist dark:group-hover:text-emerald-300">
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
            className="absolute -right-2.5 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-mist bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:border-slate-soft hover:bg-mist-light sm:inline-flex dark:border-white/15 dark:bg-navy/95 dark:text-mist dark:hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}

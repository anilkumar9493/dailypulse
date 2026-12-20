"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SafeImage } from "@/components/common/SafeImage";

function formatBriefDate(isoString) {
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

export function HeroSection({ leadStory, sideStories = [] }) {
  const { t, dict } = useLanguage();

  if (!leadStory) return null;

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-mist pb-3.5 dark:border-white/10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent dark:text-emerald-400">
            {dict.home.heroTitle}
          </p>
          <p className="mt-0.5 text-[13px] text-steel dark:text-slate-soft">
            {dict.home.heroSubtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
        <a
          href={leadStory.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col overflow-hidden rounded-2xl border border-mist bg-white transition duration-200 hover:border-slate-soft/70 hover:shadow-[0_12px_32px_-16px_rgba(15,23,42,0.18)] dark:border-white/10 dark:bg-navy"
        >
          <div className="aspect-[16/9] w-full overflow-hidden bg-mist dark:bg-navy-deep">
            <SafeImage
              src={leadStory.imageUrl}
              alt={leadStory.title}
              category={leadStory.category}
              label={leadStory.source}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5 text-[11.5px]">
              <span className="rounded-md bg-accent/10 px-2 py-0.5 font-semibold uppercase tracking-wide text-accent dark:bg-emerald-400/15 dark:text-emerald-300">
                {t(`nav.${leadStory.category}`)}
              </span>
              <span className="font-semibold text-steel dark:text-slate-soft">
                {leadStory.source}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-soft">
                <Clock className="h-3 w-3" />
                {formatBriefDate(leadStory.publishedAt)}
              </span>
            </div>

            <h1 className="text-[20px] font-bold leading-[1.28] tracking-tight text-navy transition group-hover:text-accent sm:text-[24px] dark:text-white dark:group-hover:text-emerald-300">
              {leadStory.title}
            </h1>

            {leadStory.summary && (
              <p className="mt-2.5 line-clamp-2 text-[14px] leading-relaxed text-steel dark:text-slate-soft">
                {leadStory.summary}
              </p>
            )}

            <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-accent dark:text-emerald-400">
              {dict.news.readMore}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>
        </a>

        {sideStories.length > 0 && (
          <div className="flex flex-col divide-y divide-mist rounded-2xl border border-mist bg-white dark:divide-white/10 dark:border-white/10 dark:bg-navy">
            {sideStories.map((story) => (
              <a
                key={story.id}
                href={story.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 items-start gap-3.5 p-4 transition first:rounded-t-2xl last:rounded-b-2xl hover:bg-mist-light/75 dark:hover:bg-white/[0.04]"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2 text-[11px]">
                    <span className="font-semibold uppercase tracking-wide text-accent dark:text-emerald-400">
                      {t(`nav.${story.category}`)}
                    </span>
                    <span className="truncate text-slate-soft">
                      {story.source}
                    </span>
                  </div>
                  <h2 className="line-clamp-2 text-[14px] font-semibold leading-snug text-navy transition group-hover:text-accent dark:text-white dark:group-hover:text-emerald-300">
                    {story.title}
                  </h2>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-soft">
                    <Clock className="h-3 w-3" />
                    {formatBriefDate(story.publishedAt)}
                  </p>
                </div>

                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-mist sm:h-[68px] sm:w-24 dark:bg-navy-deep">
                  <SafeImage
                    src={story.imageUrl}
                    alt={story.title}
                    category={story.category}
                    label={story.source}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

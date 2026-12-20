"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Tv } from "lucide-react";
import { SafeImage } from "@/components/common/SafeImage";

export function OttWeeklyStrip({ releases = [], platforms = ["All"] }) {
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollerRef = useRef(null);

  const filtered = useMemo(() => {
    if (selectedPlatform === "All") return releases;
    return releases.filter((item) => item.platform === selectedPlatform);
  }, [releases, selectedPlatform]);

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollLeft = 0;
    updateScrollState();
    const timer = window.setTimeout(updateScrollState, 50);
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [filtered, updateScrollState]);

  if (!releases.length) return null;

  const handleScroll = (direction) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 260,
      behavior: "smooth",
    });
  };

  return (
    <section className="space-y-3 rounded-2xl border border-slate-soft/45 bg-white p-4 shadow-sm dark:border-steel/45 dark:bg-navy">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-mist dark:bg-mist dark:text-navy">
            <Tv className="h-3.5 w-3.5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-navy dark:text-mist">
              This Week on OTT
            </h2>
            <p className="text-[11px] text-steel dark:text-slate-soft">
              Telugu releases first · Sample weekly guide
            </p>
          </div>
        </div>

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
          {platforms.map((platform) => {
            const active = selectedPlatform === platform;
            return (
              <button
                key={platform}
                type="button"
                onClick={() => setSelectedPlatform(platform)}
                className={`shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  active
                    ? "bg-navy text-mist dark:bg-mist dark:text-navy"
                    : "bg-mist-light text-steel hover:bg-mist hover:text-navy dark:bg-navy-deep dark:text-slate-soft dark:hover:bg-steel/35 dark:hover:text-mist"
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => handleScroll(-1)}
            aria-label="Scroll left"
            className="absolute -left-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-soft/50 bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:bg-mist sm:inline-flex dark:border-steel/60 dark:bg-navy/95 dark:text-mist dark:hover:bg-steel/40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}

        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth"
        >
          {filtered.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-56 shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-soft/35 bg-mist-light/40 text-left transition hover:border-steel/55 hover:shadow-sm dark:border-steel/40 dark:bg-navy-deep/60"
            >
              <div className="relative h-28 w-full overflow-hidden bg-mist dark:bg-navy-deep">
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  category="movies"
                  label={item.platform}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-2 top-2 rounded-md bg-navy/85 px-2 py-0.5 text-[10px] font-semibold text-mist backdrop-blur-sm">
                  {item.platform}
                </span>
                <span className="absolute right-2 top-2 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-navy backdrop-blur-sm">
                  {item.language}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-2.5">
                <h3 className="line-clamp-1 text-xs font-bold text-navy group-hover:text-steel dark:text-mist dark:group-hover:text-white">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[10.5px] text-steel dark:text-slate-soft">
                  {item.genre}
                </p>
                <div className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-medium text-slate-soft">
                  <Calendar className="h-3 w-3" />
                  {item.releaseDate}
                </div>
              </div>
            </a>
          ))}
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={() => handleScroll(1)}
            aria-label="Scroll right"
            className="absolute -right-2 top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-soft/50 bg-white/95 text-navy shadow-md backdrop-blur-sm transition hover:bg-mist sm:inline-flex dark:border-steel/60 dark:bg-navy/95 dark:text-mist dark:hover:bg-steel/40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}

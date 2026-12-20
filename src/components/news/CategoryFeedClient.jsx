"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, Tv, X } from "lucide-react";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { NewsGrid } from "@/components/news/NewsGrid";
import { EmptyState } from "@/components/common/EmptyState";
import { OttWeeklyStrip } from "@/components/movies/OttWeeklyStrip";

function InlineFilterDropdown({ value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-soft/55 bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:bg-mist dark:border-steel/55 dark:bg-navy dark:text-mist dark:hover:bg-steel/35"
      >
        <span className="max-w-[110px] truncate">{value}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-steel transition-transform duration-150 dark:text-slate-soft ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <ul className="absolute right-0 top-full z-40 mt-1.5 max-h-60 min-w-[160px] overflow-y-auto rounded-xl border border-slate-soft/45 bg-white p-1.5 shadow-lg dark:border-steel/60 dark:bg-navy-darkest">
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <li key={option}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                    isSelected
                      ? "bg-navy font-semibold text-mist dark:bg-steel/50 dark:text-white"
                      : "text-navy hover:bg-mist dark:text-slate-soft dark:hover:bg-navy dark:hover:text-mist"
                  }`}
                >
                  <span className="truncate">{option}</span>
                  {isSelected && <Check className="h-3 w-3 shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function CategoryFeedClient({
  categoryKey,
  title,
  subtitle,
  articles = [],
  ottReleases = [],
  ottPlatforms = [],
  filterOptions = [],
}) {
  const [query, setQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(
    filterOptions[0] || "All"
  );
  const [showOtt, setShowOtt] = useState(false);

  const hasOtt = ottReleases.length > 0;
  const hasFilter = filterOptions.length > 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      const matchesFilter =
        !hasFilter ||
        selectedFilter === filterOptions[0] ||
        item.tag === selectedFilter;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [articles, query, hasFilter, selectedFilter, filterOptions]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-soft/40 pb-2.5 dark:border-steel/40">
        <div className="flex shrink-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy text-mist dark:bg-mist dark:text-navy">
            <CategoryIcon name={categoryKey} className="h-4 w-4" />
          </span>
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-lg font-bold tracking-tight text-navy sm:text-xl dark:text-mist">
              {title}
            </h1>
            {subtitle && (
              <p className="hidden text-xs text-steel xl:block dark:text-slate-soft">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          {hasFilter && (
            <InlineFilterDropdown
              value={selectedFilter}
              options={filterOptions}
              onChange={setSelectedFilter}
            />
          )}

          {hasOtt && (
            <button
              type="button"
              onClick={() => setShowOtt((prev) => !prev)}
              aria-expanded={showOtt}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                showOtt
                  ? "border-navy bg-navy text-mist dark:border-mist dark:bg-mist dark:text-navy"
                  : "border-slate-soft/55 bg-white text-navy hover:bg-mist dark:border-steel/55 dark:bg-navy dark:text-mist dark:hover:bg-steel/35"
              }`}
            >
              <Tv className="h-3.5 w-3.5" />
              <span>OTTs</span>
            </button>
          )}

          <div className="relative min-w-0 flex-1 sm:max-w-[220px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-soft" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${title.toLowerCase()}...`}
              aria-label={`Search ${title}`}
              className="w-full rounded-lg border border-slate-soft/55 bg-white py-1.5 pl-8 pr-7 text-xs text-navy outline-none transition placeholder:text-slate-soft focus:border-steel focus:ring-2 focus:ring-steel/20 dark:border-steel/55 dark:bg-navy dark:text-mist"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-slate-soft transition hover:bg-mist hover:text-navy dark:hover:bg-steel/35 dark:hover:text-mist"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {hasOtt && (
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
            showOtt
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <OttWeeklyStrip releases={ottReleases} platforms={ottPlatforms} />
          </div>
        </div>
      )}

      {(query.trim() || (hasFilter && selectedFilter !== filterOptions[0])) && (
        <p className="text-xs font-medium text-steel dark:text-slate-soft">
          Showing{" "}
          <strong className="text-navy dark:text-mist">{filtered.length}</strong>{" "}
          of {articles.length} stories
          {hasFilter && selectedFilter !== filterOptions[0]
            ? ` in ${selectedFilter}`
            : ""}
          {query.trim() ? ` for "${query.trim()}"` : ""}
        </p>
      )}

      {filtered.length ? (
        <NewsGrid articles={filtered} />
      ) : (
        <EmptyState
          title="No matching stories"
          description="Try changing the filter or clearing your search term."
        />
      )}
    </div>
  );
}

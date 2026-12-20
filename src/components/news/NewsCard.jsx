"use client";

import { useEffect, useState } from "react";
import { Bookmark, BookmarkCheck, Clock, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BOOKMARKS_EVENT, isBookmarked, removeBookmark, saveBookmark } from "@/lib/bookmarks";
import { useToast } from "@/context/ToastContext";
import { SafeImage } from "@/components/common/SafeImage";

function formatDate(isoString) {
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

export function NewsCard({ article, onBookmarkChange }) {
  const { dict } = useLanguage();
  const { showToast } = useToast();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => setSaved(isBookmarked(article.id));
    sync();
    window.addEventListener(BOOKMARKS_EVENT, sync);
    return () => window.removeEventListener(BOOKMARKS_EVENT, sync);
  }, [article.id]);

  const handleToggleBookmark = () => {
    if (saved) {
      removeBookmark(article.id);
      setSaved(false);
      showToast("Removed from saved", "removed");
    } else {
      saveBookmark(article);
      setSaved(true);
      showToast("Saved to reading list", "saved");
    }
    if (onBookmarkChange) {
      onBookmarkChange();
    }
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-soft/45 bg-white shadow-sm transition duration-200 hover:border-steel/55 hover:shadow-md sm:flex-row dark:border-steel/45 dark:bg-navy">
      <div className="relative h-44 w-full shrink-0 overflow-hidden bg-mist sm:h-auto sm:w-44 dark:bg-navy-deep">
        <SafeImage
          src={article.imageUrl}
          alt={article.title}
          category={article.category}
          label={article.source}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-semibold text-steel dark:text-slate-soft">
            {article.source}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-slate-soft">
            <Clock className="h-3 w-3" />
            {formatDate(article.publishedAt)}
          </span>
        </div>

        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-left"
        >
          <h3 className="mb-2 line-clamp-2 text-[15px] font-bold leading-snug text-navy transition group-hover:text-steel dark:text-mist dark:group-hover:text-white">
            {article.title}
          </h3>
        </a>

        <p className="mb-3 line-clamp-2 flex-1 text-xs leading-relaxed text-steel sm:text-sm dark:text-slate-soft">
          {article.summary}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-mist pt-3 dark:border-steel/35">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-navy transition hover:text-steel dark:text-mist dark:hover:text-white"
          >
            {dict.news.readMore}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-label={saved ? dict.news.saved : dict.news.save}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
              saved
                ? "bg-navy text-mist dark:bg-mist dark:text-navy"
                : "bg-mist-light text-navy hover:bg-mist dark:bg-navy-deep dark:text-slate-soft dark:hover:bg-steel/40 dark:hover:text-mist"
            }`}
          >
            {saved ? (
              <BookmarkCheck className="h-3.5 w-3.5" />
            ) : (
              <Bookmark className="h-3.5 w-3.5" />
            )}
            {saved ? dict.news.saved : dict.news.save}
          </button>
        </div>
      </div>
    </article>
  );
}

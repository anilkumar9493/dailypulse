"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  Bookmark,
  BookmarkCheck,
  Clock,
  ExternalLink,
  X,
} from "lucide-react";
import {
  BOOKMARKS_EVENT,
  isBookmarked,
  removeBookmark,
  saveBookmark,
} from "@/lib/bookmarks";
import { useToast } from "@/context/ToastContext";
import { CategoryIcon } from "@/components/common/CategoryIcon";
import { SafeImage } from "@/components/common/SafeImage";

const ReaderContext = createContext({
  openArticle: () => {},
  closeArticle: () => {},
});

function formatFullDate(isoString) {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

export function ReaderProvider({ children }) {
  const { showToast } = useToast();
  const [article, setArticle] = useState(null);
  const [saved, setSaved] = useState(false);

  const openArticle = useCallback((nextArticle) => {
    setArticle(nextArticle);
  }, []);

  const closeArticle = useCallback(() => {
    setArticle(null);
  }, []);

  useEffect(() => {
    if (!article) return;
    const syncSaved = () => setSaved(isBookmarked(article.id));
    syncSaved();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeArticle();
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(BOOKMARKS_EVENT, syncSaved);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(BOOKMARKS_EVENT, syncSaved);
      document.body.style.overflow = "";
    };
  }, [article, closeArticle]);

  const handleToggleSave = () => {
    if (!article) return;
    if (saved) {
      removeBookmark(article.id);
      showToast("Removed from saved", "removed");
    } else {
      saveBookmark(article);
      showToast("Saved to reading list", "saved");
    }
  };

  return (
    <ReaderContext.Provider value={{ openArticle, closeArticle }}>
      {children}

      {article && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
        >
          <button
            type="button"
            aria-label="Close reader"
            onClick={closeArticle}
            className="absolute inset-0 bg-navy-darkest/55 backdrop-blur-[2px] transition-opacity"
          />

          <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl dark:bg-navy">
            <div className="flex items-center justify-between border-b border-mist px-5 py-3.5 dark:border-steel/40">
              <div className="flex items-center gap-2 text-xs font-semibold capitalize text-steel dark:text-slate-soft">
                <CategoryIcon name={article.category} className="h-4 w-4" />
                <span>{article.category}</span>
                <span className="text-slate-soft/60">·</span>
                <span>{article.source}</span>
              </div>

              <button
                type="button"
                onClick={closeArticle}
                aria-label="Close"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-steel transition hover:bg-mist hover:text-navy dark:text-slate-soft dark:hover:bg-steel/35 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="h-56 w-full overflow-hidden bg-mist sm:h-64 dark:bg-navy-deep">
                <SafeImage
                  src={article.imageUrl}
                  alt={article.title}
                  category={article.category}
                  label={article.source}
                  loading="eager"
                />
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-soft">
                  <Clock className="h-3.5 w-3.5" />
                  {formatFullDate(article.publishedAt)}
                </div>

                <h2 className="text-xl font-bold leading-snug tracking-tight text-navy sm:text-2xl dark:text-white">
                  {article.title}
                </h2>

                <p className="text-sm leading-7 text-steel sm:text-[15px] dark:text-mist/90">
                  {article.summary}
                </p>

                <p className="border-t border-mist pt-3 text-xs text-slate-soft dark:border-steel/35">
                  Summary from <strong className="text-steel dark:text-mist">{article.source}</strong>. Tap Original Source below to read the complete story.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-mist bg-mist-light/60 px-5 py-3.5 dark:border-steel/40 dark:bg-navy-darkest/60">
              <button
                type="button"
                onClick={handleToggleSave}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  saved
                    ? "bg-navy text-mist dark:bg-mist dark:text-navy"
                    : "border border-slate-soft/60 bg-white text-navy hover:bg-mist dark:border-steel/60 dark:bg-navy dark:text-mist dark:hover:bg-steel/35"
                }`}
              >
                {saved ? (
                  <BookmarkCheck className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                {saved ? "Saved" : "Save Article"}
              </button>

              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-steel px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy dark:bg-steel dark:hover:bg-steel/80"
              >
                Original Source
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </ReaderContext.Provider>
  );
}

export function useReader() {
  return useContext(ReaderContext);
}

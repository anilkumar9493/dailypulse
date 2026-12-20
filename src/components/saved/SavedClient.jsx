"use client";

import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { getDictionary } from "@/i18n";
import { BOOKMARKS_EVENT, clearBookmarks, getBookmarks } from "@/lib/bookmarks";
import { useToast } from "@/context/ToastContext";
import { NewsGrid } from "@/components/news/NewsGrid";
import { EmptyState } from "@/components/common/EmptyState";

export function SavedClient() {
  const dict = getDictionary();
  const { showToast } = useToast();
  const [articles, setArticles] = useState([]);
  const [loaded, setLoaded] = useState(false);

  const loadSaved = useCallback(() => {
    setArticles(getBookmarks());
    setLoaded(true);
  }, []);

  useEffect(() => {
    const id = window.setTimeout(loadSaved, 0);
    window.addEventListener(BOOKMARKS_EVENT, loadSaved);
    window.addEventListener("storage", loadSaved);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(BOOKMARKS_EVENT, loadSaved);
      window.removeEventListener("storage", loadSaved);
    };
  }, [loadSaved]);

  const handleClearAll = () => {
    clearBookmarks();
    setArticles([]);
    showToast("Cleared all saved articles", "removed");
  };

  if (!loaded) {
    return (
      <div className="py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
        {dict.common.loading}
      </div>
    );
  }

  if (!articles.length) {
    return (
      <EmptyState
        title={dict.saved.emptyTitle}
        description={dict.saved.emptyDesc}
        actionLabel={dict.saved.browseHome}
        actionHref="/"
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleClearAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/60"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {dict.saved.clearAll}
        </button>
      </div>
      <NewsGrid articles={articles} onBookmarkChange={loadSaved} />
    </div>
  );
}

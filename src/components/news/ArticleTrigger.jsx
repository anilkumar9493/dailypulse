"use client";

import { useReader } from "@/context/ReaderContext";

export function ArticleTrigger({ article, className = "", children }) {
  const { openArticle } = useReader();

  return (
    <button
      type="button"
      onClick={() => openArticle(article)}
      className={`text-left ${className}`}
    >
      {children}
    </button>
  );
}

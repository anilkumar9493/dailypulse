"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import { getDictionary } from "@/i18n";

export function ErrorState({ title, description, onRetry }) {
  const dict = getDictionary();

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/70 px-6 py-12 text-center dark:border-rose-900/50 dark:bg-rose-950/20">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
        {title || dict.common.errorTitle}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-zinc-600 dark:text-zinc-400">
        {description || dict.common.errorDesc}
      </p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          <RotateCcw className="h-4 w-4" />
          {dict.common.retry}
        </button>
      )}
    </div>
  );
}

"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex h-9 items-center rounded-lg border border-slate-soft/50 bg-mist-light p-0.5 text-[11px] font-semibold dark:border-steel/60 dark:bg-navy-deep"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`h-full cursor-pointer rounded-md px-2 transition ${
          lang === "en"
            ? "bg-navy text-mist shadow-sm dark:bg-mist dark:text-navy"
            : "text-steel hover:text-navy dark:text-slate-soft dark:hover:text-mist"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("te")}
        className={`h-full cursor-pointer rounded-md px-2 transition ${
          lang === "te"
            ? "bg-navy text-mist shadow-sm dark:bg-mist dark:text-navy"
            : "text-steel hover:text-navy dark:text-slate-soft dark:hover:text-mist"
        }`}
      >
        తె
      </button>
    </div>
  );
}

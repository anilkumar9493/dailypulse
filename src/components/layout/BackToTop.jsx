"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("common.backToTop")}
      title={t("common.backToTop")}
      className={`fixed bottom-20 right-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-soft/45 bg-navy/95 text-mist shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-steel focus:outline-none focus:ring-2 focus:ring-steel/50 md:bottom-6 md:right-6 dark:border-steel/60 dark:bg-mist/95 dark:text-navy dark:hover:bg-white ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4 stroke-[2.5]" />
    </button>
  );
}

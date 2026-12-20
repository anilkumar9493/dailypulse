"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BOOKMARKS_EVENT, getBookmarks } from "@/lib/bookmarks";
import { useLanguage } from "@/context/LanguageContext";
import { CategoryIcon } from "@/components/common/CategoryIcon";

const MOBILE_TABS = [
  { href: "/", labelKey: "nav.home", icon: "home" },
  { href: "/india", labelKey: "nav.india", icon: "india" },
  { href: "/tech", labelKey: "nav.tech", icon: "tech" },
  { href: "/gold-silver", labelKey: "nav.goldSilver", icon: "gold-silver" },
  { href: "/saved", labelKey: "nav.saved", icon: "saved" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const syncCount = () => setSavedCount(getBookmarks().length);
    syncCount();
    window.addEventListener(BOOKMARKS_EVENT, syncCount);
    window.addEventListener("storage", syncCount);
    return () => {
      window.removeEventListener(BOOKMARKS_EVENT, syncCount);
      window.removeEventListener("storage", syncCount);
    };
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-soft/45 bg-white/95 backdrop-blur-md md:hidden dark:border-steel/45 dark:bg-navy/95"
    >
      <div className="grid h-16 grid-cols-5 items-center px-1">
        {MOBILE_TABS.map((tab) => {
          const active = isActive(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`relative flex flex-col items-center justify-center gap-1 py-1.5 text-[10.5px] font-medium transition ${
                active
                  ? "font-semibold text-navy dark:text-white"
                  : "text-steel dark:text-slate-soft"
              }`}
            >
              {active && (
                <span className="absolute top-0 h-[2.5px] w-8 rounded-full bg-navy dark:bg-mist" />
              )}
              <span className="relative">
                <CategoryIcon name={tab.icon} className="h-[18px] w-[18px]" />
                {tab.href === "/saved" && savedCount > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 inline-flex min-w-[15px] items-center justify-center rounded-full bg-navy px-1 py-0.2 text-[9px] font-bold leading-[14px] text-mist dark:bg-mist dark:text-navy">
                    {savedCount}
                  </span>
                )}
              </span>
              <span className="truncate max-w-[68px]">{t(tab.labelKey)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

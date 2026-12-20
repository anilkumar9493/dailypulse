"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Newspaper, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { BOOKMARKS_EVENT, getBookmarks } from "@/lib/bookmarks";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { AuthMenu } from "@/components/layout/AuthMenu";
import { CategoryIcon } from "@/components/common/CategoryIcon";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(0);
  const { t } = useLanguage();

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
    <header className="sticky top-0 z-40 border-b border-slate-soft/35 bg-gradient-to-r from-white via-[#eef3f7] to-[#dde6ed]/90 shadow-[0_2px_10px_rgba(39,55,77,0.08)] backdrop-blur-md dark:border-steel/40 dark:from-[#121b26] dark:via-[#27374d] dark:to-[#3d566d] dark:shadow-[0_2px_12px_rgba(0,0,0,0.3)]">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-mist shadow-sm transition group-hover:bg-steel dark:bg-mist dark:text-navy dark:group-hover:bg-white">
            <Newspaper className="h-[18px] w-[18px]" />
          </span>
          <span className="text-[19px] font-bold tracking-tight text-navy dark:text-white">
            {siteConfig.appName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                  active
                    ? "font-semibold text-navy dark:text-white"
                    : "font-medium text-steel hover:bg-mist-light/70 hover:text-navy dark:text-slate-soft dark:hover:bg-steel/25 dark:hover:text-mist"
                }`}
              >
                <CategoryIcon
                  name={link.href}
                  className={`h-3.5 w-3.5 transition-colors ${
                    active ? "text-navy dark:text-mist" : "text-slate-soft"
                  }`}
                />
                <span>{t(link.labelKey)}</span>
                {link.href === "/saved" && savedCount > 0 && (
                  <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-navy px-1.5 py-0.5 text-[10px] font-bold leading-none text-mist dark:bg-mist dark:text-navy">
                    {savedCount}
                  </span>
                )}
                {active && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-navy dark:bg-mist" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <AuthMenu />
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-soft/45 bg-mist-light/80 text-navy transition hover:bg-mist lg:hidden dark:border-steel/60 dark:bg-navy-deep dark:text-mist dark:hover:bg-steel/40"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="border-t border-mist bg-white px-4 py-3 lg:hidden dark:border-steel/35 dark:bg-navy">
          <div className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition ${
                    active
                      ? "bg-mist-light font-semibold text-navy dark:bg-navy-deep dark:text-white"
                      : "font-medium text-steel hover:bg-mist-light/70 hover:text-navy dark:text-slate-soft dark:hover:bg-navy-deep/60 dark:hover:text-mist"
                  }`}
                >
                  {active && (
                    <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-full bg-navy dark:bg-mist" />
                  )}
                  <CategoryIcon name={link.href} className="h-4 w-4" />
                  <span>{t(link.labelKey)}</span>
                  {link.href === "/saved" && savedCount > 0 && (
                    <span className="ml-auto inline-flex min-w-[20px] items-center justify-center rounded-full bg-navy px-1.5 py-0.5 text-[10px] font-bold leading-none text-mist dark:bg-mist dark:text-navy">
                      {savedCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

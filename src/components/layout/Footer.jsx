import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n";

export function Footer() {
  const dict = getDictionary();

  return (
    <footer className="mt-10 border-t border-slate-soft/40 bg-white pb-20 md:mt-12 md:pb-0 dark:border-steel/40 dark:bg-navy">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-4 text-center text-xs text-steel sm:flex-row sm:px-6 sm:text-left dark:text-slate-soft">
        <p className="font-semibold text-navy dark:text-mist">
          {siteConfig.appName} © 2026
        </p>
        <p>{dict.common.footerNote}</p>
      </div>
    </footer>
  );
}

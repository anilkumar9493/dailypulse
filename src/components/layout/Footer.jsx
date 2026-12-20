import { siteConfig } from "@/config/site";
import { getDictionary } from "@/i18n";

export function Footer() {
  const dict = getDictionary();

  return (
    <footer className="mt-14 border-t border-mist bg-white pb-20 md:mt-16 md:pb-0 dark:border-white/10 dark:bg-navy-darkest">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-steel sm:flex-row sm:px-6 sm:text-left lg:px-8 dark:text-slate-soft">
        <p className="font-semibold text-navy dark:text-mist">
          {siteConfig.appName} © 2026
        </p>
        <p>{dict.common.footerNote}</p>
      </div>
    </footer>
  );
}

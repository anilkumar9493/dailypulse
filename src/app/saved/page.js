import { getDictionary } from "@/i18n";
import { SavedClient } from "@/components/saved/SavedClient";
import { CategoryIcon } from "@/components/common/CategoryIcon";

export const metadata = {
  title: "Saved Articles — DailyPulse",
};

export default function SavedPage() {
  const dict = getDictionary();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2.5 border-b border-slate-soft/40 pb-2.5 dark:border-steel/40">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-mist dark:bg-mist dark:text-navy">
          <CategoryIcon name="saved" className="h-4 w-4" />
        </span>
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-lg font-bold tracking-tight text-navy sm:text-xl dark:text-mist">
            {dict.saved.pageTitle}
          </h1>
          <p className="hidden text-xs text-steel md:block dark:text-slate-soft">
            {dict.saved.pageSubtitle}
          </p>
        </div>
      </div>

      <SavedClient />
    </div>
  );
}

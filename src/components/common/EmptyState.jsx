import Link from "next/link";
import { Inbox } from "lucide-react";

export function EmptyState({ title, description, actionLabel, actionHref }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-soft/60 bg-white px-6 py-14 text-center dark:border-steel/55 dark:bg-navy">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-mist text-steel dark:bg-navy-deep dark:text-slate-soft">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="text-base font-semibold text-navy dark:text-mist">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-steel dark:text-slate-soft">{description}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-5 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-mist transition hover:bg-steel dark:bg-mist dark:text-navy dark:hover:bg-white"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

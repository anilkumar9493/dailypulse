export function NewsSkeletonCard() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-soft/45 bg-white sm:flex-row dark:border-steel/45 dark:bg-navy">
      <div className="h-44 w-full shrink-0 animate-pulse bg-mist sm:h-40 sm:w-44 dark:bg-navy-deep" />
      <div className="flex flex-1 flex-col space-y-3 p-4 sm:p-5">
        <div className="flex justify-between">
          <div className="h-3 w-20 animate-pulse rounded bg-mist dark:bg-steel/30" />
          <div className="h-3 w-24 animate-pulse rounded bg-mist dark:bg-steel/30" />
        </div>
        <div className="h-4 w-5/6 animate-pulse rounded bg-mist dark:bg-steel/30" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-mist dark:bg-steel/30" />
        <div className="space-y-2 pt-1">
          <div className="h-3 w-full animate-pulse rounded bg-mist-light dark:bg-navy-deep" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-mist-light dark:bg-navy-deep" />
        </div>
        <div className="mt-auto flex justify-between border-t border-mist pt-3 dark:border-steel/35">
          <div className="h-4 w-24 animate-pulse rounded bg-mist dark:bg-steel/30" />
          <div className="h-7 w-16 animate-pulse rounded-lg bg-mist dark:bg-steel/30" />
        </div>
      </div>
    </div>
  );
}

export function NewsSkeletonGrid({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <NewsSkeletonCard key={index} />
      ))}
    </div>
  );
}

import { NewsSkeletonGrid } from "@/components/news/NewsSkeleton";

export default function Loading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-8 w-56 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-zinc-100 dark:bg-zinc-800/70" />
      </div>
      <NewsSkeletonGrid count={6} />
    </div>
  );
}

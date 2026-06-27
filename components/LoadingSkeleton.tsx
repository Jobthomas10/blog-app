export function CardSkeleton() {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card p-5 space-y-4 animate-pulse">
      <div className="aspect-[16/10] w-full rounded-xl bg-muted" />
      <div className="space-y-3">
        <div className="h-4 w-1/4 rounded bg-muted" />
        <div className="h-6 w-3/4 rounded bg-muted" />
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-5/6 rounded bg-muted" />
      </div>
      <div className="pt-4 border-t border-border mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-muted" />
          <div className="h-3 w-16 rounded bg-muted" />
        </div>
        <div className="h-3 w-20 rounded bg-muted" />
      </div>
    </div>
  );
}

export function FeaturedSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden rounded-2xl border border-border bg-card animate-pulse">
      <div className="aspect-[16/10] lg:aspect-auto lg:col-span-7 min-h-[300px] sm:min-h-[380px] bg-muted" />
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 space-y-6">
        <div className="space-y-4">
          <div className="h-4 w-1/4 rounded bg-muted" />
          <div className="h-8 w-3/4 rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-2/3 rounded bg-muted" />
        </div>
        <div className="pt-6 border-t border-border mt-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-muted" />
            <div className="space-y-1">
              <div className="h-3.5 w-20 rounded bg-muted" />
              <div className="h-3 w-12 rounded bg-muted" />
            </div>
          </div>
          <div className="h-3.5 w-32 rounded bg-muted" />
        </div>
      </div>
    </div>
  );
}

export default function LoadingSkeleton() {
  return (
    <div className="space-y-12">
      {/* Featured Skeleton */}
      <FeaturedSkeleton />

      {/* Grid Header Skeletons */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-6">
        <div className="h-10 w-full max-w-md rounded-2xl bg-muted animate-pulse" />
        <div className="h-10 w-48 rounded-xl bg-muted animate-pulse" />
      </div>

      {/* Cards Grid Skeletons */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}

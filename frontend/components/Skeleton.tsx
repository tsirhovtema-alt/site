export function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-md animate-pulse">
      <div className="h-48 bg-zinc-200" />
      <div className="p-4 space-y-2">
        <div className="h-6 w-2/3 rounded bg-zinc-200" />
        <div className="h-4 w-1/3 rounded bg-zinc-200" />
        <div className="h-4 w-1/4 rounded bg-zinc-200" />
        <div className="mt-2 h-9 w-32 rounded-full bg-zinc-200" />
      </div>
    </div>
  );
}

export function BannerSkeleton() {
  return <div className="h-52 w-full animate-pulse rounded-3xl bg-zinc-200" />;
}

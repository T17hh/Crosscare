export function CardSkeleton() {
  return (
    <div className="skeleton rounded-card overflow-hidden">
      <div className="h-48 bg-neutral-gray-100" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 bg-neutral-gray-100 rounded" />
        <div className="h-3 w-1/2 bg-neutral-gray-100 rounded" />
        <div className="h-3 w-full bg-neutral-gray-100 rounded" />
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

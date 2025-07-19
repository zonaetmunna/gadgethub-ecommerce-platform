import { Skeleton } from "@/components/ui/skeleton"

interface ProductGridSkeletonProps {
  count?: number
}

export function ProductGridSkeleton({ count = 12 }: ProductGridSkeletonProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-neutral-900 rounded-lg overflow-hidden border border-neutral-800">
          <Skeleton className="aspect-square w-full bg-neutral-800" />
          <div className="p-4 space-y-3">
            <Skeleton className="h-4 w-3/4 bg-neutral-800" />
            <Skeleton className="h-3 w-1/2 bg-neutral-800" />
            <Skeleton className="h-3 w-1/3 bg-neutral-800" />
            <Skeleton className="h-6 w-1/4 bg-neutral-800" />
            <Skeleton className="h-10 w-full bg-neutral-800" />
          </div>
        </div>
      ))}
    </div>
  )
}

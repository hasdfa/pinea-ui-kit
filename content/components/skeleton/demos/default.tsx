import { Skeleton } from "@/components/ui/skeleton"

export default function SkeletonDefault() {
  return (
    <div className="w-72 rounded-3xl border border-border bg-surface-2 p-5">
      <Skeleton className="h-4 w-28 rounded-full" />
      <Skeleton className="mt-4 h-10 w-36 rounded-xl" />
      <Skeleton className="mt-4 h-6 w-20 rounded-full" />
      <Skeleton className="mt-5 h-16 w-full rounded-2xl" />
    </div>
  )
}

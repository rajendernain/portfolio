'use client'

import { Skeleton } from "@/components/ui/skeleton"

export default function ToolCardSkeleton() {
  return (
    <div className="relative rounded-2xl border p-5 flex items-center justify-between bg-muted/40">

      <div className="flex items-center gap-4">

        {/* Icon */}
        <Skeleton className="h-11 w-11 rounded-lg"/>

        {/* Text */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-32"/>
          <Skeleton className="h-3 w-20"/>
        </div>

      </div>

      {/* Percentage */}
      <Skeleton className="h-4 w-10"/>

    </div>
  )
}


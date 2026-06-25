'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function AchievementSkeleton() {

  const items = Array.from({ length: 6 })

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-72 mx-auto"/>
          <Skeleton className="h-6 w-64 mx-auto"/>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {items.map((_, i) => (
            <div
              key={i}
              className="border rounded-xl p-4 space-y-4 bg-card"
            >

              {/* Title + badge */}
              <div className="flex justify-between items-start gap-3">
                <Skeleton className="h-4 w-40"/>
                <Skeleton className="h-5 w-16 rounded-full"/>
              </div>

              {/* Type / issuer */}
              <Skeleton className="h-3 w-32"/>

              {/* Date */}
              <Skeleton className="h-3 w-24"/>

              {/* Description */}
              <div className="space-y-2 pt-2">
                <Skeleton className="h-4 w-full"/>
                <Skeleton className="h-4 w-5/6"/>
                <Skeleton className="h-4 w-4/6"/>
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center pt-4">
                <Skeleton className="h-3 w-20"/>
                <Skeleton className="h-4 w-14"/>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

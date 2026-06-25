'use client'

import { Skeleton } from "@/components/ui/skeleton"

export default function ToolsSkeleton() {

  const items = Array.from({ length: 6 })

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-72 mx-auto"/>
          <Skeleton className="h-6 w-96 mx-auto"/>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">

          {items.map((_, i) => (
            <div
              key={i}
              className="relative rounded-2xl border p-5 flex items-center justify-between bg-muted/40"
            >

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
          ))}

        </div>

        {/* View more */}
        <div className="text-center">
          <Skeleton className="h-5 w-32 mx-auto"/>
        </div>

      </div>
    </section>
  )
}


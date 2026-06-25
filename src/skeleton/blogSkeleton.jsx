'use client'

import { Skeleton } from "@/components/ui/skeleton"

export default function BlogSkeleton() {

  const items = Array.from({ length: 6 })

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-72 mx-auto"/>
          <Skeleton className="h-6 w-64 mx-auto"/>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {items.map((_, i) => (
            <div key={i} className="border rounded-lg overflow-hidden bg-card">

              {/* Image */}
              <Skeleton className="aspect-video w-full"/>

              <div className="p-4 space-y-3">

                {/* Category + date */}
                <div className="flex items-center gap-2">
                  <Skeleton className="h-5 w-20 rounded-full"/>
                  <Skeleton className="h-4 w-28"/>
                  <Skeleton className="h-4 w-20"/>
                </div>

                {/* Title */}
                <Skeleton className="h-5 w-3/4"/>

                {/* Excerpt */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full"/>
                  <Skeleton className="h-4 w-5/6"/>
                  <Skeleton className="h-4 w-4/6"/>
                </div>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap">
                  <Skeleton className="h-5 w-14 rounded-md"/>
                  <Skeleton className="h-5 w-16 rounded-md"/>
                  <Skeleton className="h-5 w-12 rounded-md"/>
                </div>

                {/* Read more */}
                <Skeleton className="h-4 w-24"/>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}


'use client'

import { Skeleton } from "@/components/ui/skeleton"

export default function ServiceSkeleton() {

  const featured = Array.from({ length: 2 })
  const regular = Array.from({ length: 6 })

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-48 mx-auto"/>
          <Skeleton className="h-6 w-64 mx-auto"/>
        </div>

        {/* Featured Services */}
        <div className="space-y-6">
          <Skeleton className="h-8 w-48"/>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featured.map((_, i) => (
              <div
                key={i}
                className="border rounded-lg p-8 space-y-4 bg-card"
              >

                <Skeleton className="h-12 w-12 rounded-lg"/>

                <Skeleton className="h-6 w-3/4"/>

                <div className="space-y-2">
                  <Skeleton className="h-4 w-full"/>
                  <Skeleton className="h-4 w-5/6"/>
                </div>

                {/* Features */}
                <div className="space-y-2 pt-2">
                  <Skeleton className="h-4 w-40"/>
                  <Skeleton className="h-3 w-5/6"/>
                  <Skeleton className="h-3 w-4/6"/>
                  <Skeleton className="h-3 w-3/6"/>
                </div>

                {/* Pricing + timeline */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <Skeleton className="h-8 w-24"/>
                  <Skeleton className="h-5 w-20"/>
                </div>

                {/* Tech */}
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-6 w-16 rounded-full"/>
                  <Skeleton className="h-6 w-20 rounded-full"/>
                  <Skeleton className="h-6 w-14 rounded-full"/>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Regular Services */}
        <div className="space-y-6">

          <Skeleton className="h-8 w-40"/>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {regular.map((_, i) => (
              <div
                key={i}
                className="border rounded-lg p-6 space-y-3 bg-card"
              >

                <Skeleton className="h-10 w-10 rounded-lg"/>

                <Skeleton className="h-5 w-3/4"/>

                <div className="space-y-2">
                  <Skeleton className="h-4 w-full"/>
                  <Skeleton className="h-4 w-5/6"/>
                </div>

                <div className="space-y-2">
                  <Skeleton className="h-3 w-4/6"/>
                  <Skeleton className="h-3 w-3/6"/>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <Skeleton className="h-6 w-24"/>
                  <Skeleton className="h-4 w-32"/>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  )
}

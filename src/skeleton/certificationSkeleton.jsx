'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function CertificationSkeleton() {

  const items = Array.from({ length: 4 })

  return (
    <section className="py-20 px-6 bg-muted/60">
      <div className="container mx-auto max-w-6xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-64 mx-auto"/>
          <Skeleton className="h-6 w-96 mx-auto"/>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {items.map((_, i) => (
            <div
              key={i}
              className="border rounded-lg p-6 sm:p-8 space-y-4 bg-card"
            >

              {/* Title + issuer */}
              <div className="flex justify-between items-start gap-4">

                <div className="flex gap-3 items-start">

                  <Skeleton className="h-10 w-10 rounded-lg"/>

                  <div className="space-y-2">
                    <Skeleton className="h-5 w-48"/>
                    <Skeleton className="h-4 w-32"/>
                  </div>

                </div>

                <Skeleton className="h-5 w-5"/>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Skeleton className="h-4 w-full"/>
                <Skeleton className="h-4 w-5/6"/>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-6 w-20 rounded-full"/>
                <Skeleton className="h-6 w-24 rounded-full"/>
                <Skeleton className="h-6 w-16 rounded-full"/>
              </div>

              {/* Issued date */}
              <Skeleton className="h-4 w-32 mt-4"/>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}
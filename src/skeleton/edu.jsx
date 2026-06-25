'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function EducationSkeleton() {

  const items = Array.from({ length: 4 })

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl space-y-12">

        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-60 mx-auto"/>
          <Skeleton className="h-6 w-72 mx-auto"/>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {items.map((_, i) => (
            <div key={i} className="border rounded-xl p-6 space-y-4">

              <Skeleton className="h-6 w-3/4"/>
              <Skeleton className="h-4 w-1/2"/>
              <Skeleton className="h-4 w-1/3"/>

              <Skeleton className="h-8 w-40"/>

              <div className="space-y-2">
                <Skeleton className="h-4 w-full"/>
                <Skeleton className="h-4 w-11/12"/>
                <Skeleton className="h-4 w-9/12"/>
              </div>

              <Skeleton className="h-4 w-32"/>

              <div className="space-y-2">
                <Skeleton className="h-3 w-5/6"/>
                <Skeleton className="h-3 w-4/6"/>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}


'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function ExperienceSkeleton() {

  const items = Array.from({ length: 3 })

  return (
    <section className="py-28 px-6">
      <div className="container mx-auto max-w-6xl space-y-12">

        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-72 mx-auto"/>
          <Skeleton className="h-6 w-60 mx-auto"/>
        </div>

        <div className="space-y-10">
          {items.map((_, i) => (
            <div key={i} className="border rounded-lg p-6 space-y-4">

              <Skeleton className="h-6 w-48"/>
              <Skeleton className="h-4 w-32"/>
              <Skeleton className="h-4 w-40"/>

              <div className="space-y-2">
                <Skeleton className="h-4 w-full"/>
                <Skeleton className="h-4 w-5/6"/>
              </div>

              <div className="flex gap-2 flex-wrap">
                <Skeleton className="h-6 w-16"/>
                <Skeleton className="h-6 w-14"/>
                <Skeleton className="h-6 w-12"/>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

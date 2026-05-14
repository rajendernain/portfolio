'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function AboutSkeleton() {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl space-y-8">

        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-56 mx-auto"/>
          <Skeleton className="h-6 w-80 mx-auto"/>
        </div>

        <div className="space-y-4">
          <Skeleton className="h-4 w-full"/>
          <Skeleton className="h-4 w-11/12"/>
          <Skeleton className="h-4 w-10/12"/>
          <Skeleton className="h-4 w-9/12"/>
          <Skeleton className="h-4 w-8/12"/>
        </div>

      </div>
    </section>
  )
}

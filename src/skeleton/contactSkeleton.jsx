'use client'

import { Skeleton } from "@/components/ui/skeleton"

export default function ContactSkeleton() {
  return (
    <section className="py-20 px-6 pb-40">
      <div className="container mx-auto max-w-4xl space-y-12">

        {/* Header */}
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-60 mx-auto"/>
          <Skeleton className="h-6 w-80 mx-auto"/>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Contact Info */}
          <div className="space-y-6">

            <Skeleton className="h-6 w-48"/>

            {[1,2,3].map((i) => (
              <div key={i} className="flex items-start gap-4">
                <Skeleton className="w-12 h-12 rounded-lg"/>
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-24"/>
                  <Skeleton className="h-4 w-40"/>
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="space-y-4 pt-6">
              <Skeleton className="h-5 w-32"/>
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-8 w-20 rounded-lg"/>
                <Skeleton className="h-8 w-24 rounded-lg"/>
                <Skeleton className="h-8 w-20 rounded-lg"/>
                <Skeleton className="h-8 w-24 rounded-lg"/>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="space-y-4">

            <Skeleton className="h-10 w-full rounded-md"/>
            <Skeleton className="h-10 w-full rounded-md"/>
            <Skeleton className="h-24 w-full rounded-md"/>
            <Skeleton className="h-10 w-32 rounded-md"/>

          </div>

        </div>
      </div>
    </section>
  )
}

// 'use client'
// import React from "react";
//
// export default function HeroSkeleton() {
//     return (
//         <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
//             <div className="relative z-10 container mx-auto max-w-6xl">
//                 <div className="@container">
//                     <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8 @lg:gap-12 items-center animate-pulse">
//
//                         {/* Text Section */}
//                         <div className="@container/hero space-y-4">
//
//                             {/* Name */}
//                             <div className="h-12 w-64 bg-muted rounded-md" />
//
//                             {/* Flip text */}
//                             <div className="h-6 w-72 bg-muted rounded-md" />
//
//                             {/* Bio */}
//                             <div className="space-y-2">
//                                 <div className="h-4 w-full bg-muted rounded-md" />
//                                 <div className="h-4 w-5/6 bg-muted rounded-md" />
//                                 <div className="h-4 w-4/6 bg-muted rounded-md" />
//                             </div>
//
//                             {/* Social buttons */}
//                             <div className="flex gap-3 pt-4">
//                                 <div className="h-10 w-24 bg-muted rounded-lg" />
//                                 <div className="h-10 w-24 bg-muted rounded-lg" />
//                                 <div className="h-10 w-24 bg-muted rounded-lg" />
//                             </div>
//
//                             {/* Meta info */}
//                             <div className="flex gap-4 pt-4">
//                                 <div className="h-4 w-40 bg-muted rounded-md" />
//                                 <div className="h-4 w-32 bg-muted rounded-md" />
//                                 <div className="h-4 w-20 bg-muted rounded-md" />
//                             </div>
//
//                         </div>
//
//                         {/* Image Section */}
//                         <div className="relative aspect-square rounded-2xl overflow-hidden border-4 border-primary/20 w-full">
//                             <div className="w-full h-full bg-muted" />
//
//                             {/* Availability badge */}
//                             <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-full bg-muted w-40 h-8" />
//                         </div>
//
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }
'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function HeroSkeleton() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Text */}
        <div className="space-y-6">
          <Skeleton className="h-12 w-64" />
          <Skeleton className="h-8 w-80" />

          <div className="space-y-2">
            <Skeleton className="h-4 w-full"/>
            <Skeleton className="h-4 w-5/6"/>
            <Skeleton className="h-4 w-4/6"/>
          </div>

          <div className="flex gap-3">
            <Skeleton className="h-10 w-28"/>
            <Skeleton className="h-10 w-28"/>
            <Skeleton className="h-10 w-28"/>
          </div>

          <div className="flex gap-4 pt-2">
            <Skeleton className="h-4 w-40"/>
            <Skeleton className="h-4 w-32"/>
            <Skeleton className="h-4 w-20"/>
          </div>
        </div>

        {/* Image */}
        <Skeleton className="aspect-square w-full rounded-2xl"/>
      </div>
    </section>
  )
}


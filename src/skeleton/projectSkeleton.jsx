// 'use client'
// import React from "react";
//
// export default function ProjectSkeleton() {
//
//   const items = Array.from({ length: 6 });
//
//   return (
//     <section className="py-20 px-6">
//       <div className="container mx-auto max-w-6xl animate-pulse">
//
//         {/* Header */}
//         <div className="text-center mb-16 space-y-4">
//           <div className="h-10 w-72 bg-muted rounded-md mx-auto" />
//           <div className="h-6 w-64 bg-muted rounded-md mx-auto" />
//         </div>
//
//         {/* Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
//
//           {items.map((_, index) => (
//             <div
//               key={index}
//               className="bg-card border rounded-lg overflow-hidden space-y-4"
//             >
//
//               {/* Image */}
//               <div className="aspect-video bg-muted w-full" />
//
//               <div className="p-4 space-y-3">
//
//                 {/* Category */}
//                 <div className="h-5 w-24 bg-muted rounded-full" />
//
//                 {/* Title */}
//                 <div className="h-5 w-3/4 bg-muted rounded-md" />
//
//                 {/* Description */}
//                 <div className="space-y-2">
//                   <div className="h-4 w-full bg-muted rounded-md" />
//                   <div className="h-4 w-5/6 bg-muted rounded-md" />
//                   <div className="h-4 w-4/6 bg-muted rounded-md" />
//                 </div>
//
//                 {/* Technologies */}
//                 <div className="flex gap-2 flex-wrap pt-2">
//                   <div className="h-6 w-14 bg-muted rounded-md" />
//                   <div className="h-6 w-16 bg-muted rounded-md" />
//                   <div className="h-6 w-12 bg-muted rounded-md" />
//                   <div className="h-6 w-10 bg-muted rounded-md" />
//                 </div>
//
//                 {/* Buttons */}
//                 <div className="flex flex-col gap-2 pt-3">
//                   <div className="h-8 w-full bg-muted rounded-lg" />
//                   <div className="h-8 w-full bg-muted rounded-lg" />
//                 </div>
//
//               </div>
//
//             </div>
//           ))}
//
//         </div>
//       </div>
//     </section>
//   );
// }
//
'use client'
import { Skeleton } from "@/components/ui/skeleton"

export default function ProjectSkeleton() {

  const items = Array.from({ length: 6 })

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">

        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <Skeleton className="h-10 w-72 mx-auto" />
          <Skeleton className="h-6 w-64 mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {items.map((_, index) => (
            <div key={index} className="border rounded-lg overflow-hidden">

              {/* Image */}
              <Skeleton className="aspect-video w-full" />

              <div className="p-4 space-y-3">

                {/* Category */}
                <Skeleton className="h-5 w-24 rounded-full" />

                {/* Title */}
                <Skeleton className="h-5 w-3/4" />

                {/* Description */}
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>

                {/* Technologies */}
                <div className="flex gap-2 flex-wrap pt-2">
                  <Skeleton className="h-6 w-16 rounded-md" />
                  <Skeleton className="h-6 w-14 rounded-md" />
                  <Skeleton className="h-6 w-12 rounded-md" />
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2 pt-2">
                  <Skeleton className="h-8 w-full rounded-lg" />
                  <Skeleton className="h-8 w-full rounded-lg" />
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}


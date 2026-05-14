//
// import {Card, CardContent} from "../../ui/card";
//
// export default function ToolCard({ name, category, percentage, icon: Icon }) {
//     return (
//         <Card className="relative overflow-hidden rounded-2xl border bg-muted/40 hover:bg-muted transition duration-300 group">
//             {/* subtle pattern */}
//             <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,#00000010_0px,#00000010_1px,transparent_1px,transparent_6px)]" />
//
//             <CardContent className="relative flex items-center justify-between p-5">
//                 <div className="flex items-center gap-4">
//                     {/* ICON */}
//                     <div className="h-11 w-11 rounded-lg bg-background flex items-center justify-center shadow-sm group-hover:scale-110 transition">
//                         <Icon className="text-xl" />
//                     </div>
//
//                     {/* TEXT */}
//                     <div>
//                         <p className="font-semibold text-base">{name}</p>
//                         <p className="text-xs text-muted-foreground uppercase tracking-wide">
//                             {category}
//                         </p>
//
//                         {/* PROGRESS BAR */}
//                         {/*<div className="mt-2 h-1.5 w-32 bg-muted rounded-full overflow-hidden">*/}
//                         {/*    <div*/}
//                         {/*        className="h-full bg-foreground transition-all duration-500"*/}
//                         {/*        style={{ width: `${percentage}%` }}*/}
//                         {/*    />*/}
//                         {/*</div>*/}
//                     </div>
//                 </div>
//
//                 {/* % */}
//                 <span className="text-sm font-semibold text-muted-foreground">
//           {percentage}%
//         </span>
//             </CardContent>
//         </Card>
//     );
// }



import React from "react";
import {Card, CardContent} from "../../ui/card";
import {DynamicSkillIcon} from "@/components/DynamicSkillIcon";

export default function ToolCard({ name, category, percentage, icon }) {
    return (
        <Card className="relative overflow-hidden rounded-2xl border bg-muted/40 hover:bg-muted transition duration-300 group">
            {/* subtle pattern */}
            <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,#00000010_0px,#00000010_1px,transparent_1px,transparent_6px)]" />

            <CardContent className="relative flex items-center justify-between p-5">
                <div className="flex items-center gap-4">
                    {/* ICON */}
                    <div className="h-11 w-11 rounded-lg bg-background flex items-center justify-center shadow-sm group-hover:scale-110 transition">
                        {typeof icon === 'string' ? (
                            <DynamicSkillIcon iconName={icon} className="text-xl" />
                        ) : (
                            React.isValidElement(icon) ? icon : (typeof icon === 'function' ? React.createElement(icon, { className: "text-xl" }) : null)
                        )}
                    </div>

                    {/* TEXT */}
                    <div>
                        <p className="font-semibold text-base">{name}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                            {category}
                        </p>

                         {/*PROGRESS BAR */}
                        <div className="mt-2 h-1.5 w-32 bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-foreground transition-all duration-500"
                                style={{ width: `${percentage}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* % */}
                <span className="text-sm font-semibold text-muted-foreground">
          {percentage}%
        </span>
            </CardContent>
        </Card>
    );
}
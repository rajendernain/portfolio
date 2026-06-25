"use client";
import React, {useEffect, useState} from "react";
import { motion } from "framer-motion";
import {IconExternalLink, IconCalendar} from "@tabler/icons-react";
import { format } from "date-fns";
import {fetchAchievementData} from "@/apiData/api";
import AchievementSkeleton from "@/skeleton/achievementSkeleton";

export default function AdminAchievementSection({ showFeaturedFirst = true }) {
    const [achievement_data, setAchievement_data] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // Call the API function directly
        fetchAchievementData()
            .then((data) => {
                // Logic after success
                setAchievement_data(data);
            })
            .catch((err) => {
                // Logic after error
                setError(err.message);
            })
            .finally(() => {
                // Logic that runs in both cases
                setLoading(false);
            });
    }, []);


    if (loading) return <AchievementSkeleton/>;
    if (error) return <p>{error}</p>;
    // helper: check for non-empty string
    const isNonEmptyString = (v) => typeof v === "string" && v.trim() !== "";

    // safe date formatting
    const safeFormat = (dateStr, fmt = "dd MMM yyyy") => {
        if (!isNonEmptyString(dateStr)) return "";
        const d = new Date(dateStr);
        if (Number.isNaN(d.getTime())) return "";
        return format(d, fmt);
    };
    // copy & sort: featured first (if option true), then by order ascending
    const sorted = achievement_data
        .slice()
        .sort((a, b) => {
            if (showFeaturedFirst) {
                if (a.featured && !b.featured) return -1;
                if (!a.featured && b.featured) return 1;
            }
            return (a.order ?? 999) - (b.order ?? 999);
        });


    return (

        <section id="achievements" className="py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                {/*header*/}
                <div className="section-heading text-center reveal-text mb-16">
                    <p className="section-eyebrow">Milestones</p>
                    <h2 className="section-title">Achievements & Awards</h2>
                    <div className="section-line mx-auto" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sorted.map((ach, i) => {

                        return (
                            <motion.article
                                key={ach.title + i}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: i * 0.06 }}
                                viewport={{ once: true }}
                                className={`group relative bg-card border rounded-xl overflow-hidden p-4 flex flex-col transition hover:shadow-lg ${
                                    ach.featured ? "ring-2 ring-primary/20" : ""
                                }`}
                            >
                                {/* top: image + meta */}
                                <div className="flex items-start gap-4">

                                    <div className="flex-1">
                                        <div className="flex items-center justify-between gap-2">
                                            <h3 className="text-[16px] font-semibold line-clamp-2">{ach.title}</h3>

                                            {ach.featured && (
                                                <span className="text-[12px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                          Featured
                        </span>
                                            )}
                                        </div>

                                        <p className="text-[12px] text-muted-foreground mt-1">
                                            <span className="font-medium text-[12px]">{ach.type}</span>
                                            {ach.issuer ? ` • ${ach.issuer}` : ""}
                                        </p>

                                        {ach.date && (
                                            <div className="text-[12px] text-muted-foreground mt-1 inline-flex items-center gap-1">
                                                <IconCalendar className="w-3 h-3 text-muted-foreground" />
                                                <span className="font-medium text-[12px]">{safeFormat(ach.date)}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* description */}
                                {ach.description && (
                                    <p className="text-[14px] text-muted-foreground mt-3 line-clamp-4">{ach.description}</p>
                                )}

                                <div className="mt-4 flex items-center justify-between gap-4">
                                    <div className="text-[12px] text-muted-foreground">#{ach.type.toLowerCase()}</div>
                                    <div className="flex items-center gap-2">
                                        {isNonEmptyString(ach.url) && (
                                            <a
                                                href={ach.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-xs text-primary hover:underline"
                                            >
                                                <IconExternalLink className="w-4 h-4" />
                                                <span>View</span>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

            </div>
        </section>

    )
}
'use client'
import React, {useEffect, useState} from 'react'
import {IconAward, IconCalendar} from "@tabler/icons-react";
import {BookOpen} from "lucide-react";
import {formatDate} from "date-fns";
import {fetchEducationData, fetchExperienceData} from "@/apiData/api";
import {fetchAdminEducationData} from "@/apiData/adminApi";

export default function GetEducationSection() {
    const [edu_data, setEdu_data] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // Call the API function directly
        fetchAdminEducationData()
            .then((data) => {
                // Logic after success
                setEdu_data(data);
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

    if (loading) return (
        <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
                <p className="text-muted-foreground">Loading education records...</p>
            </div>
        </div>
    );
    
    if (error) return (
        <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <IconAward className="w-6 h-6 text-destructive" />
                </div>
                <p className="text-destructive font-medium">Error loading education data</p>
                <p className="text-sm text-muted-foreground">{error}</p>
            </div>
        </div>
    );

    if (edu_data.length === 0) return (
        <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
                <IconAward className="w-12 h-12 text-muted-foreground/50 mx-auto" />
                <p className="text-muted-foreground">No education records found</p>
                <p className="text-sm text-muted-foreground">Add your first education record to get started</p>
            </div>
        </div>
    );

    return (
        <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {edu_data.map((edu, index) => (
                    <div key={`${edu.institution}-${edu.degree}-${edu.start_date}`}
                         className="group relative bg-gradient-to-br from-card to-card/50 border-2 border-border hover:border-primary/50 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
                        
                        {/* Accent gradient bar with animation */}
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-blue-500 to-purple-500 z-10 group-hover:h-2 transition-all duration-300"/>
                        
                        {/* Background pattern */}
                        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none"/>
                        
                        <div className="relative z-10 p-6 space-y-4">
                            {/* Header Section */}
                            <div className="space-y-3">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0 space-y-2">
                                        <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors duration-300 line-clamp-2">
                                            {edu.degree}
                                        </h3>
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"/>
                                            <p className="text-base font-semibold text-primary">
                                                {edu.institution}
                                            </p>
                                        </div>
                                        <p className="text-sm text-muted-foreground font-medium flex items-center gap-2">
                                            <BookOpen className="w-3.5 h-3.5"/>
                                            {edu.fieldOfStudy}
                                        </p>
                                    </div>
                                    
                                    {/* Status Badge */}
                                    {edu.current && (
                                        <div className="shrink-0">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-semibold border border-blue-500/20 animate-pulse">
                                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"/>
                                                Active
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Metadata Tags */}
                            <div className="flex flex-wrap gap-2">
                                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm font-medium group/date">
                                    <IconCalendar className="w-4 h-4 text-primary group-hover/date:scale-110 transition-transform"/>
                                    <span>
                                        {edu.start_date && formatDate(edu.start_date, "MMM yyyy")} - {" "}
                                        {edu.current ? (
                                            <span className="text-blue-600 dark:text-blue-400 font-semibold">Present</span>
                                        ) : edu.end_date ? (
                                            formatDate(edu.end_date, "MMM yyyy")
                                        ) : (
                                            "N/A"
                                        )}
                                    </span>
                                </div>
                                
                                {edu.gpa && (
                                    <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 text-sm font-bold group/gpa hover:from-primary/20 hover:to-purple-500/20 transition-all">
                                        <IconAward className="w-4 h-4 text-primary group-hover/gpa:rotate-12 transition-transform"/>
                                        <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                            CGPA: {edu.gpa}
                                        </span>
                                    </div>
                                )}
                            </div>
                            
                            {/* Description */}
                            {edu.description && (
                                <div className="pt-2">
                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                        {edu.description}
                                    </p>
                                </div>
                            )}
                            
                            {/* Achievement Section */}
                            {edu.achievement && edu.achievement.length > 0 && (
                                <div className="pt-2">
                                    <div className="p-4 rounded-xl bg-gradient-to-br from-muted/50 to-muted/30 border border-muted-foreground/10 space-y-3 hover:border-primary/20 transition-colors">
                                        <h4 className="text-sm font-bold flex items-center gap-2 text-foreground">
                                            <div className="p-1.5 rounded-lg bg-primary/10">
                                                <IconAward className="w-4 h-4 text-primary" />
                                            </div>
                                            Achievements & Honors
                                        </h4>
                                        <ul className="space-y-2">
                                            {edu.achievement.map((achievement, i) => (
                                                <li key={i} className="flex items-start gap-3 group/item">
                                                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary group-hover/item:scale-150 transition-transform flex-shrink-0"/>
                                                    <span className="text-sm text-muted-foreground group-hover/item:text-foreground transition-colors flex-1">
                                                        {achievement}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Hover Effect Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"/>
                    </div>
                ))}
            </div>
        </div>
    )
}

"use client";

import ToolCard from "../tool-cards/tools_cards";
import React, {useEffect, useState} from "react";
import Link from "next/link";
import {CircleChevronRight} from "lucide-react";
import {getUserSkillsData} from "@/apiData/api";
import ToolCardSkeleton from "../../../skeleton/tool";

export default function ToolsSection() {
    const [skills, setSkills] = useState([]);
    const [meta, setMeta] = useState({ nextbtn: false });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const response = await getUserSkillsData();
                setSkills(response.data || []);
                setMeta(response.meta || { nextbtn: false });
            } catch (error) {
                console.error("Failed to fetch skills:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSkills();
    }, []);

    if (loading) {
        return (
            <ToolCardSkeleton/>
        );
    }

    return (
        <section className="py-20" id="skills">
            <div className="max-w-6xl mx-auto px-6">
                {/* HEADER */}

                <div className="section-heading text-center reveal-text mb-16">
                    <p className="section-eyebrow">What I Know</p>
                    <h2 className="section-title">Skills & Expertise</h2>
                    <div className="section-line mx-auto" />
                </div>

                {/* GRID */}
                <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6">
                    {skills.map((skill, i) => (
                        <ToolCard
                            key={i}
                            name={skill.technologies}
                            category={skill.category}
                            percentage={skill.proficiency}
                            icon={skill.icon}
                        />
                    ))}
                </div>
                {meta.nextbtn && (
                    <div className="text-center mt-12">
                        <Link className="text-lg text-muted-foreground max-w-2xl mx-auto" href={""}>
                            view more
                            <CircleChevronRight className="inline-block ml-2"/>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
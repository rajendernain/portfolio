// components/tools-section.jsx
"use client";

import ToolCard from "../tool-cards/tools_cards";
import {getSkillsData} from "@/apiData/adminApi";
import React, {useEffect, useState} from "react";
import Link from "next/link";
import {CircleChevronRight} from "lucide-react";
import {getUserSkillsData} from "@/apiData/api";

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
            <div className="py-20 text-center">
                <p className="text-lg text-muted-foreground">Loading skills...</p>
            </div>
        );
    }

    return (
        <section className="py-20">
            <div className="max-w-6xl mx-auto px-6">
                {/* HEADER */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">
                        Skills & Expertise
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A comprehensive overview of my technical proficiencies and tools I work daily
                    </p>
                </div>

                {/* GRID */}
                <div className="grid md:grid-cols-2 gap-6">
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
import React from 'react'

import SkillConfig from "./SkillChart.jsx";

export default function Skill() {
  return (
    <section id="skills" className="py-20 px-6">
        <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">
                    Skills & Expertise
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    A comprehensive overview of my technical proficiencies and tools I work daily
                </p>
            </div>
            <SkillConfig/>
        </div>
    </section>
  )
}

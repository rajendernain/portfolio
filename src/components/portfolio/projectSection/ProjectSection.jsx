'use client'
import React, {useEffect, useState} from 'react'
import Image from "next/image";
import Link from "next/link";
import {IconAward} from "@tabler/icons-react";
import { fetchProjectData} from "@/apiData/api";
import ProjectSkeleton from "@/skeleton/projectSkeleton";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";



export default function GetProjectSection() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Call the API function directly
        fetchProjectData()
            .then((data) => {
                // Logic after success
                setProjects(data);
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

    if (loading) return <ProjectSkeleton/>;

    if (error) return (
        <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <IconAward className="w-6 h-6 text-destructive" />
                </div>
                <p className="text-destructive font-medium">Error loading projects data</p>
                <p className="text-sm text-muted-foreground">{error}</p>
            </div>
        </div>
    );

    if (projects.length === 0) return (
        <div className="flex items-center justify-center py-12">
            <div className="text-center space-y-3">
                <IconAward className="w-12 h-12 text-muted-foreground/50 mx-auto" />
                <p className="text-muted-foreground">No project records found</p>
                <p className="text-sm text-muted-foreground">Add your first project record to get started</p>
            </div>
        </div>
    );
    return (
        <section id="projects" className="py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="section-heading text-center reveal-text mb-16">
                    <p className="section-eyebrow">
                        Some of my best work
                    </p>
                    <h2 className="section-title">Featured Projects</h2>

                    <div className="section-line mx-auto" />
                </div>
                <div className="@container">
                    <div className="grid grid-cols-1 @2xl:grid-cols-2 @5xl:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div key={project._id}
                                 className="@container/card group bg-card border rounded-lg hover:shadow-xl overflow-hidden transition-all duration-300">
                                {/*    project content */}
                                <div className="p-4 @md/card:p-6 @md/card:space-y-4 space-y-3">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                    <span
                                        className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary @md/card:py-1 ">
                                        {project.category}
                                    </span>
                                        </div>
                                        <h3 className="text-lg @md/card:text-xl font-semibold mb-2 line-clamp-2">
                                            {project.title}
                                        </h3>
                                        <p className="text-muted-foreground @ms/card:text-sm text-xs line-clamp-4">
                                            {project.description}
                                        </p>
                                    </div>
                                    {/*    tech stack */}
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 @md/card:gap-2">
                                            {project.technologies.slice(0, 4).map((tech, idx) => (
                                                <Badge key={idx}
                                                      className="text-xs px-2 py-0.5 @md/card:py-1 rounded-md bg-muted dark:text-white dark:bg-transparent text-muted-foreground">
                                    {tech}
                                </Badge>
                                            ))}
                                            {project.technologies.length > 4 && (
                                                <span
                                                    className="text-xs px-2 py-0.5 rounded-md bg-muted @md/card:py-1 ">
                                    +{project.technologies.length - 4}
                                </span>
                                            )}
                                        </div>
                                    )}
                                    {/*    Actions  */}

                                    <div className="flex flex-row gap-2 pt-2">
                                        {project.liveUrl && (
                                            <Button asChild>
                                                <Link
                                                    href={project.liveUrl}
                                                    target={`_blank`}
                                                    rel="noopener noreferrer"
                                                    className="flex-1 text-center px-3 py-2 rounded-lg bg-primary text-primary-foreground @md/card:px-4 hover:bg-primary/90 transition-colors text-xs"
                                                    onClick={() =>{project.title }}
                                                >
                                                    Live Demo
                                                </Link>
                                            </Button>

                                        )}
                                        {project.githubUrl && (
                                            <Button asChild variant="outline">
                                            <Link
                                                href={project.githubUrl}
                                                target={`_blank`}
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center px-3 py-2 rounded-lg  @md/card:px-4  text-xs"
                                                onClick={() => project.title }
                                            >
                                                GitHub
                                            </Link>
                                            </Button>
                                        )}
                                    </div>

                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

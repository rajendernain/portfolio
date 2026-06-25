'use client'
import React, {useEffect, useState} from 'react'
import Image from "next/image";
import Link from "next/link";
import {getProjectData} from "@/apiData/adminApi";
import {IconAward} from "@tabler/icons-react";
import {fetchProjectData} from "@/apiData/api";



export default function GetProjectSection() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        // Call the API function directly
        fetchProjectData()
            .then((data) => {
                // Parse technologies if they're stringified JSON
                const normalizedData = data.map(project => {
                    let technologies = project.technologies;
                    
                    // Check if technologies is an array with a stringified JSON
                    if (Array.isArray(technologies) && technologies.length > 0 && typeof technologies[0] === 'string') {
                        try {
                            // Try to parse the first element if it's a JSON string
                            technologies = JSON.parse(technologies[0]);
                        } catch (e) {
                            // If parsing fails, keep as is
                            console.warn('Could not parse technologies:', e);
                        }
                    }
                    
                    return {
                        ...project,
                        technologies
                    };
                });
                
                setProjects(normalizedData);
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
                <p className="text-muted-foreground">Loading projects records...</p>
            </div>
        </div>
    );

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
        <section id="projects" className="py-20 px-6 bg-muted/30">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold md:text-5xl mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-xl text-muted-foreground">Some of my best work</p>
                </div>
                <div className="@container">
                    <div className="grid grid-cols-1 @2xl:grid-cols-2 @5xl:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div key={project._id}
                                 className="@container/card group bg-card border rounded-lg hover:shadow-xl overflow-hidden transition-all duration-300">
                                {/*  image  */}
                                <div className="relative aspect-video overflow-hidden bg-muted">
                                    {project.coverImage ? (
                                        <Image src={project.coverImage} alt='project'
                                               className='object-cover group-hover:scale-105 transition-transform duration-300'
                                               width={600} height={400}/>
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-muted">
                                            <span className="text-muted-foreground text-sm">No image</span>
                                        </div>
                                    )}
                                    <div
                                        className="absolute inset-0 bg-background/10 backdrop-blur-[2p transition-opacity duration-300"/>
                                </div>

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
                                        <p className="text-muted-foreground @ms/card:text-sm text-xs line-clamp-4 text-justify leading-relaxed ">
                                            {project.description}
                                        </p>
                                    </div>
                                    {/*    tech stack */}
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 @md/card:gap-2">
                                            {project.technologies.slice(0, 4).map((tech, idx) => (
                                                <span key={idx}
                                                      className="text-xs px-2 py-0.5 @md/card:py-1 rounded-md bg-muted">
                                    {tech}
                                </span>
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

                                    <div className="flex flex-col gap-2 pt-2">
                                        {project.liveUrl && (
                                            <Link
                                                href={project.liveUrl}
                                                target={`_blank`}
                                                rel="noopener noreferrer"
                                                className="flex-1 text-center px-3 py-2 rounded-lg bg-primary text-primary-foreground @md/card:px-4 hover:bg-primary/90 transition-colors text-xs"
                                            >
                                                Live Demo
                                            </Link>
                                        )}
                                        {project.githubUrl && (
                                            <Link
                                                href={project.githubUrl}
                                                target={`_blank`}
                                                rel="noopener noreferrer"
                                                className="px-3 py-2 @md/card:px-4 @md/card:text-sm rounded-lg border hover:bg-accent transition-colors text-xs text-center"
                                            >
                                                GitHub
                                            </Link>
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

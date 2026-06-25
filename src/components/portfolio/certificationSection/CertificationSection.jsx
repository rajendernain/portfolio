'use client'
import React, { useEffect, useState } from 'react'
import { ExternalLink, Award } from "lucide-react"
import Link from "next/link";
import { fetchCertificateData } from "@/apiData/api";
import CertificationSkeleton from "@/skeleton/certificationSkeleton";

/* ─── Cert card ─────────────────────────────────────────────────────── */

function CertCard({ cert }) {
    const accent = cert.accentColor || "#3b82f6";

    return (
        <Link
            href={cert.credentialUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
        >
            <div className="relative h-full flex flex-col gap-0 rounded-2xl border border-border bg-card overflow-hidden
                      hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/30
                      hover:border-border/80 transition-all duration-300">

                {/* Accent bar */}
                {/*<div className="h-0.5 w-full shrink-0 group-hover:h-0.75 transition-all duration-300"*/}
                {/*     style={{ background: accent }} />*/}

                <div className="flex flex-col gap-4 p-6 flex-1">

                    {/* Header row */}
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                            {/* Issuer avatar */}
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center text-[10px] font-bold font-mono shrink-0 border transition-colors duration-300"
                                style={{
                                    background: `${accent}15`,
                                    borderColor: `${accent}30`,
                                    color: accent,
                                }}
                            >
                                {cert.issuerInitials || cert.issuer?.slice(0, 3).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <h3 className="text-[16.5px] font-semibold text-foreground leading-snug line-clamp-2
                               group-hover:text-foreground/80 transition-colors">
                                    {cert.name}
                                </h3>
                                <p className="text-[14px] text-muted-foreground mt-0.5">{cert.issuer}</p>
                            </div>
                        </div>

                        <ExternalLink
                            size={14}
                            className="shrink-0 mt-0.5 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors duration-300"
                        />
                    </div>

                    {/* Description */}
                    <p className="text-[14px] text-muted-foreground leading-relaxed line-clamp-2 flex-1">
                        {cert.description}
                    </p>

                    {/* Skills */}
                    {cert.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {cert.skills.slice(0, 5).map((skill) => (
                                <span
                                    key={skill.name}
                                    className="text-[12.5px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border/60"
                                >
                  {skill.name}
                </span>
                            ))}
                            {cert.skills.length > 5 && (
                                <span className="text-[10.5px] font-mono px-2 py-0.5 text-muted-foreground/50">
                  +{cert.skills.length - 5}
                </span>
                            )}
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-border/50">
                        <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
                            <p className="text-[12px]  text-muted-foreground">
                                {new Date(cert.issueDate).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "short",
                                })}
                            </p>
                        </div>
                        <span
                            className="text-[12px] font-medium px-2 py-0.5 rounded-full border"
                            // style={{
                            //     background: `${accent}12`,
                            //     color: accent,
                            //     borderColor: `${accent}30`,
                            // }}
                        >
              Verified
            </span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

/* ─── Empty state ───────────────────────────────────────────────────── */

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-20 gap-4 col-span-2">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                <Award className="w-6 h-6 text-muted-foreground/40" />
            </div>
            <div className="text-center space-y-1">
                <p className="text-sm font-medium text-foreground">No certifications yet</p>
                <p className="text-xs text-muted-foreground">Certifications you add will show up here.</p>
            </div>
        </div>
    );
}

/* ─── Main component ────────────────────────────────────────────────── */

export default function GetCertificationSection() {
    const [certificate_data, setCertificate_data] = useState([]);
    const [loading, setLoading] = useState(true);
    const [gridVisible, setGridVisible] = useState(false);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        fetchCertificateData()
            .then((data) => setCertificate_data(data || []))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (loading) return;
        const t2 = setTimeout(() => setGridVisible(true), 180);
        return () => { clearTimeout(t2); };
    }, [loading]);

    if (loading) return <CertificationSkeleton />;

    const displayed = showAll
        ? certificate_data
        : (certificate_data || []).slice(0, 4);
    return (
        <section id="certifications" className="py-20 px-4 sm:px-6">
            <div className="container mx-auto max-w-6xl">

                {/* ── Header ── */}
                <div className="section-heading text-center reveal-text mb-16">
                    <p className="section-eyebrow">Credentials</p>
                    <h2 className="section-title">Certifications</h2>
                    <div className="section-line mx-auto" />
                </div>

                {/* ── Grid ── */}
                <div className="@container">
                    <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-4">
                        {displayed.length === 0 ? (
                            <EmptyState />
                        ) : (
                            displayed.map((cert, i) => (
                                <CertCard
                                    key={cert._id || cert.issueDate}
                                    cert={cert}
                                    index={i}
                                    visible={gridVisible}
                                />
                            ))
                        )}
                    </div>
                </div>

                {/* ── Show more / less ── */}
                {certificate_data.length > 4 && (
                    <div
                        className="mt-10 flex justify-center transition-all duration-700"
                        style={{
                            opacity: gridVisible ? 1 : 0,
                            transitionDelay: `${displayed.length * 70 + 150}ms`,
                        }}
                    >
                        <button
                            onClick={() => setShowAll((p) => !p)}
                            className="group flex items-center gap-2 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
                        >
                            {showAll ? (
                                <>
                                    Show less
                                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:-translate-y-0.5 rotate-180"
                                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </>
                            ) : (
                                <>
                                    View all {certificate_data.length} certifications
                                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-y-0.5"
                                         fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </div>
                )}

            </div>
        </section>
    );
}
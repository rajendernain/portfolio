"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useRef, useEffect, useState } from "react";
import {fetchAdminEducationData} from "@/apiData/adminApi";

// ─── Accent palette (assigned by index, cycles if > 4 items) ───────────────
const ACCENTS = ["blue", "teal", "purple", "amber"];

const accentMap = {
    blue:   { dot: "bg-blue-500",   ring: "ring-blue-200 dark:ring-blue-800",   badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",   glow: "shadow-blue-100 dark:shadow-blue-950" },
    teal:   { dot: "bg-teal-500",   ring: "ring-teal-200 dark:ring-teal-800",   badge: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950 dark:text-teal-300 dark:border-teal-800",   glow: "shadow-teal-100 dark:shadow-teal-950" },
    purple: { dot: "bg-violet-500", ring: "ring-violet-200 dark:ring-violet-800", badge: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950 dark:text-violet-300 dark:border-violet-800", glow: "shadow-violet-100 dark:shadow-violet-950" },
    amber:  { dot: "bg-amber-500",  ring: "ring-amber-200 dark:ring-amber-800",  badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800",  glow: "shadow-amber-100 dark:shadow-amber-950" },
};

// ─── Transform raw DB record → shape the card expects ─────────────────────
function normalizeEduItem(item, index) {
    const startYear = item.start_date
        ? new Date(item.start_date).getFullYear()
        : "—";
    const endYear = item.current
        ? "Present"
        : item.end_date
            ? new Date(item.end_date).getFullYear()
            : "—";

    // Use achievement entries as tags; truncate long strings to ~30 chars
    const tags = Array.isArray(item.achievement)
        ? item.achievement.map((a) =>
            a.length > 32 ? a.slice(0, 30).trimEnd() + "…" : a
        )
        : [];

    return {
        id: item._id ?? item.educationId ?? index,
        degree: item.degree ?? "",
        fieldOfStudy: item.fieldOfStudy ?? "",
        institution: item.institution ?? "",
        duration: `${startYear} – ${endYear}`,
        startYear: String(startYear),
        gpa: item.gpa != null ? String(item.gpa) : null,
        description: item.description ?? "",
        tags,
        accent: ACCENTS[index % ACCENTS.length],
    };
}

// ─── Card component ────────────────────────────────────────────────────────
function EducationCard({ item, index }) {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);
    const accent = accentMap[item.accent];

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setVisible(true);
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className="relative flex flex-col items-center"
            style={{ minWidth: "300px", maxWidth: "320px" }}
        >
            {/* Card */}
            <div
                className="transition-all duration-700 ease-out w-full"
                style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0)" : "translateY(-20px)",
                    transitionDelay: `${index * 100}ms`,
                }}
            >
                <Card
                    className={`
                        w-full border border-zinc-200 dark:border-zinc-800
                        bg-white dark:bg-zinc-900
                        hover:border-zinc-300 dark:hover:border-zinc-700
                        hover:shadow-lg ${accent.glow}
                        transition-all duration-300 group cursor-default
                        rounded-2xl
                    `}
                >
                    <CardHeader className="pb-2 pt-5 px-5">
                        <div className="flex items-start justify-between gap-2 mb-1">
                            <span className="text-[11px] font-medium tracking-widest uppercase text-zinc-400 dark:text-zinc-500 font-mono">
                                {item.duration}
                            </span>
                            {/* Only render GPA badge if value exists */}
                            {item.gpa && (
                                <span className="text-[11px] font-semibold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full">
                                    {item.gpa} GPA
                                </span>
                            )}
                        </div>
                        <h3 className="text-[15px] font-semibold text-zinc-900 dark:text-zinc-50 leading-snug">
                            {item.degree}
                        </h3>
                        <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-snug">
                            {item.fieldOfStudy}
                        </p>
                    </CardHeader>

                    <CardContent className="px-5 pb-5">
                        <div className="flex items-center gap-1.5 mb-3">
                            <svg
                                className="w-3 h-3 text-zinc-400 shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                                />
                            </svg>
                            <span className="text-[12px] font-medium text-zinc-600 dark:text-zinc-300 leading-tight">
                                {item.institution}
                            </span>
                        </div>

                        <p className="text-[12.5px] text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
                            {item.description}
                        </p>

                        {/* Achievement tags — only render if any exist */}
                        {item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                                {item.tags.map((tag, i) => (
                                    <span
                                        key={i}
                                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${accent.badge}`}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Connector stem */}
            <div
                className="w-px bg-zinc-200 dark:bg-zinc-700"
                style={{ height: "28px" }}
            />

            {/* Timeline dot */}
            <div
                className={`
                    w-4 h-4 rounded-full ${accent.dot}
                    ring-4 ${accent.ring}
                    transition-all duration-700 ease-out z-10 shrink-0
                `}
                style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "scale(1)" : "scale(0)",
                    transitionDelay: `${index * 100 + 150}ms`,
                }}
            />

            {/* Year label below dot */}
            <div
                className="mt-2 text-[11px] font-mono font-medium text-zinc-400 dark:text-zinc-500 tracking-wide"
                style={{
                    opacity: visible ? 1 : 0,
                    transition: `opacity 600ms ease ${index * 100 + 200}ms`,
                }}
            >
                {item.startYear}
            </div>
        </div>
    );
}

// ─── Skeleton loader ───────────────────────────────────────────────────────
function EducationCardSkeleton() {
    return (
        <div className="flex flex-col items-center" style={{ minWidth: "300px", maxWidth: "320px" }}>
            <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 animate-pulse">
                <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-700 rounded mb-3" />
                <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-700 rounded mb-2" />
                <div className="h-3 w-32 bg-zinc-200 dark:bg-zinc-700 rounded mb-4" />
                <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded mb-1" />
                <div className="h-3 w-5/6 bg-zinc-100 dark:bg-zinc-800 rounded" />
            </div>
            <div className="w-px h-7 bg-zinc-200 dark:bg-zinc-700" />
            <div className="w-4 h-4 rounded-full bg-zinc-200 dark:bg-zinc-700" />
        </div>
    );
}

// ─── Main section ──────────────────────────────────────────────────────────
export default function GetEducationSection() {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [eduData, setEduData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAdminEducationData()
            .then((res) => {
                // API returns { success, data: [...] }
                const items = res?.data ?? res ?? [];
                setEduData(items.map(normalizeEduItem));
            })
            .catch((err) => {
                setError(err.message ?? "Failed to load education data.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 10);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    };

    const scroll = (dir) => {
        scrollRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        el.addEventListener("scroll", checkScroll);
        checkScroll();
        return () => el.removeEventListener("scroll", checkScroll);
    }, [eduData]); // re-run after data loads so scrollWidth is accurate

    return (
        <section className="w-full py-16 px-4 overflow-hidden" id="education" >
            {/* Section header */}
            <div className="max-w-6xl mx-auto mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-px bg-zinc-300 dark:bg-zinc-700" />
                    <span className="text-[11px] font-mono font-medium tracking-widest uppercase text-zinc-400 dark:text-zinc-500">
                        Background
                    </span>
                </div>
                <h2 className="text-[clamp(2rem,5vw,4rem)] font-space font-semibold text-[#f3f0e7] leading-none tracking-tight">
                    Education
                </h2>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.15em] text-[#8a8a8a] font-inter dark:text-zinc-400 text-[15px] max-w-md">
                    Academic milestones and learning journeys that shaped my craft.
                </p>
            </div>

            {/* Scroll controls */}
            <div className="max-w-6xl mx-auto flex justify-end gap-2 mb-6 px-1">
                <button
                    onClick={() => scroll(-1)}
                    disabled={!canScrollLeft}
                    className="w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    aria-label="Scroll left"
                >
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button
                    onClick={() => scroll(1)}
                    disabled={!canScrollRight}
                    className="w-8 h-8 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    aria-label="Scroll right"
                >
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* Timeline scroll container */}
            <div className="max-w-6xl mx-auto relative">
                {/* Left fade */}
                <div
                    className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 bg-linear-to-r from-white dark:from-zinc-950 to-transparent z-10 transition-opacity duration-300"
                    style={{ opacity: canScrollLeft ? 1 : 0 }}
                />
                {/* Right fade */}
                <div
                    className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 bg-linear-to-l from-white dark:from-zinc-950 to-transparent z-10 transition-opacity duration-300"
                    style={{ opacity: canScrollRight ? 1 : 0 }}
                />

                <div
                    ref={scrollRef}
                    className="overflow-x-auto pb-4 scrollbar-hide"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {/* Error state */}
                    {error && (
                        <p className="text-sm text-red-500 dark:text-red-400 py-8 text-center">
                            {error}
                        </p>
                    )}

                    <div
                        className="flex items-end gap-0 relative"
                        style={{ width: "max-content", paddingBottom: "2px" }}
                    >
                        {/* Horizontal timeline line */}
                        <div
                            className="absolute left-0 right-0 h-px bg-zinc-200 dark:bg-zinc-800"
                            style={{ bottom: "36px" }}
                        />

                        {loading
                            ? // Skeleton placeholders while loading
                            [0, 1, 2].map((i) => (
                                <div key={i} className="flex items-end">
                                    <EducationCardSkeleton />
                                    {i < 2 && <div style={{ width: "32px" }} />}
                                </div>
                            ))
                            : eduData.map((item, i) => (
                                <div key={item.id} className="flex items-end">
                                    <EducationCard item={item} index={i} />
                                    {i < eduData.length - 1 && (
                                        <div style={{ width: "32px" }} />
                                    )}
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
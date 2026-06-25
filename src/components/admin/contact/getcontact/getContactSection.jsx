"use client";
import { Mail, MapPin, ArrowUpRight, Link2 } from "lucide-react";
import { TbBrandGithubFilled } from "react-icons/tb";
import { LuLinkedin } from "react-icons/lu";

import Link from "next/link";
import { useEffect, useState } from "react";
import {fetchContactData} from "@/apiData/adminApi";

// Map platform name → Lucide icon
function SocialIcon({ platform, size = 20 }) {
    switch (platform?.toLowerCase()) {
        case "github":    return <TbBrandGithubFilled size={size} />;
        case "linkedin":  return <LuLinkedin size={size} />;
        case "mail":
        case "email":     return <Mail size={size} />;
        default:          return <Link2 size={size} />;
    }
}

// Resolve the correct href for each platform
function resolveSocialHref(platform, url) {
    if (!url) return "#";
    // Strip any markdown-link wrapping e.g. "[label](https://...)"
    const mdMatch = url.match(/\(([^)]+)\)/);
    const cleanUrl = mdMatch ? mdMatch[1] : url;

    if (platform?.toLowerCase() === "mail" || platform?.toLowerCase() === "email") {
        return cleanUrl.startsWith("mailto:") ? cleanUrl : `mailto:${cleanUrl}`;
    }
    return cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`;
}

export default function Contact({ selectedContactId }) {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchContactData()
            .then((res) => {
                // API returns { success, message, data: [...] }
                const contacts = Array.isArray(res?.data)
                    ? res.data
                    : Array.isArray(res)
                        ? res
                        : res
                            ? [res]
                            : [];

                let contact;
                if (selectedContactId) {
                    contact = contacts.find(
                        (c) =>
                            c.contactId === selectedContactId ||
                            c._id === selectedContactId
                    );
                }
                contact = contact ?? contacts[0] ?? null;

                setProfile(contact);
            })
            .catch((err) => setError(err.message || String(err)))
            .finally(() => setLoading(false));
    }, [selectedContactId]);

    // Derive a mail entry from profile.email to always show it in the icon row
    const mailLink = profile?.email
        ? { platform: "mail", url: `mailto:${profile.email}`, _id: "mail-derived" }
        : null;

    // Merge socialLinks + derived mail link (avoid duplicate if API already has one)
    const socialLinks = (() => {
        if (!profile) return [];
        const links = Array.isArray(profile.socialLinks) ? [...profile.socialLinks] : [];
        const hasMail = links.some((l) =>
            ["mail", "email"].includes(l.platform?.toLowerCase())
        );
        if (!hasMail && mailLink) links.push(mailLink);
        return links;
    })();

    if (loading) {
        return (
            <section id="contact" className="relative z-10 py-24 lg:py-32">
                <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center animate-pulse">
                    {/* Heading skeleton */}
                    <div className="flex flex-col gap-3 items-center mb-8">
                        <div className="h-3 w-24 bg-[#2a2a2a] rounded-full" />
                        <div className="h-10 w-80 bg-[#2a2a2a] rounded-lg" />
                        <div className="w-12 h-0.5 bg-[#2a2a2a] mt-1" />
                    </div>
                    {/* Subtext skeleton */}
                    <div className="flex flex-col gap-2 items-center mb-8">
                        <div className="h-4 w-96 bg-[#2a2a2a] rounded-full" />
                        <div className="h-4 w-72 bg-[#2a2a2a] rounded-full" />
                    </div>
                    {/* Email CTA skeleton */}
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <div className="h-8 w-8 bg-[#2a2a2a] rounded-full" />
                        <div className="h-8 w-56 bg-[#2a2a2a] rounded-lg" />
                    </div>
                    {/* Location skeleton */}
                    <div className="flex items-center justify-center gap-2 mb-8">
                        <div className="h-4 w-4 bg-[#2a2a2a] rounded-full" />
                        <div className="h-4 w-48 bg-[#2a2a2a] rounded-full" />
                    </div>
                    {/* Social icons skeleton */}
                    <div className="flex items-center justify-center gap-4">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="w-11 h-11 rounded-full bg-[#2a2a2a]" />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="contact" className="relative z-10 py-24 lg:py-32">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <p className="text-sm text-red-400">
                        Failed to load contact info: {error}
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="relative z-10 py-24 lg:py-32">
            <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                {/* Heading */}
                <div className="flex flex-col gap-2 items-center reveal-text">
                    <p className="text-xs font-medium uppercase tracking-[0.15em] text-[#8a8a8a]">
                        Get In Touch
                    </p>
                    <h2 className="text-[clamp(2rem,5vw,4rem)] font-space font-semibold text-[#f3f0e7] leading-none tracking-tight">
                        Let&#39;s build something together
                    </h2>
                    <div className="w-12 h-0.5 bg-[#c9a96e] mt-3 mx-auto" />
                </div>

                <p className="mt-8 text-lg text-[#8a8a8a] max-w-xl mx-auto reveal-text">
                    I&#39;m always open to discussing new projects, creative ideas, or
                    opportunities to be part of your vision.
                </p>

                {/* Email CTA — only renders when email is available */}
                {profile?.email && (
                    <Link
                        href={`mailto:${profile.email}`}
                        className="inline-flex items-center gap-2 mt-8 text-2xl sm:text-3xl font-semibold text-[#c9a96e] hover:text-[#e8c889] transition-colors duration-300 group reveal-text cursor-hover"
                    >
                        <Mail size={28} />
                        <span className="relative">
                            {profile.email}
                            <span className="absolute bottom-0 left-0 w-0 h-px bg-[#c9a96e] group-hover:w-full transition-all duration-300" />
                        </span>
                        <ArrowUpRight
                            size={24}
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                    </Link>
                )}

                {/* Location — dynamic from API */}
                {profile?.location && (
                    <div className="flex items-center justify-center gap-2 mt-4 text-sm text-[#8a8a8a] reveal-text">
                        <MapPin size={16} />
                        <span>{profile.location}</span>
                    </div>
                )}

                {/* Social icon row — fully dynamic from socialLinks[] */}
                {socialLinks.length > 0 && (
                    <div className="flex items-center justify-center gap-4 mt-8">
                        {socialLinks.map((link) => (
                            <a
                                key={link._id ?? link.platform}
                                href={resolveSocialHref(link.platform, link.url)}
                                target={
                                    ["mail", "email"].includes(link.platform?.toLowerCase())
                                        ? undefined
                                        : "_blank"
                                }
                                rel="noopener noreferrer"
                                aria-label={link.platform}
                                className="w-11 h-11 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#8a8a8a] hover:text-[#c9a96e] hover:border-[#c9a96e] transition-all duration-300 cursor-hover"
                            >
                                <SocialIcon platform={link.platform} />
                            </a>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="mt-24 pt-8 border-t border-[#2a2a2a]">
                <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-[#8a8a8a]">
                        © {new Date().getFullYear()} Ankit Kumar. All rights reserved.
                    </p>
                    <p className="text-xs text-[#8a8a8a]">
                        Built with React, Tailwind CSS & passion
                    </p>
                </div>
            </div>
        </section>
    );
}
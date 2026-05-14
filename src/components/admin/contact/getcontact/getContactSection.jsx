'use client'
import React, {useEffect, useState, useMemo} from "react";
import {fetchContactData} from "@/apiData/adminApi";
import Link from "next/link";
import ContactForm from "@/components/portfolio/contactSection/contactForm";

export default function GetContactSection({ selectedContactId }) {
    // profile should be an object (single contact). API returns data as an array — pick matching element.
    const [profile, setProfile] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        // Call the API function directly
        fetchContactData()
            .then((data) => {
                // API helper returns `res.data?.data` which is an array of contacts.
                const contacts = Array.isArray(data) ? data : (data ? [data] : []);

                // If a selectedContactId was provided, try to find that contact.
                let contact;
                if (selectedContactId) {
                    contact = contacts.find(c => c.contactId === selectedContactId || c._id === selectedContactId);
                }

                // Fallback to first contact if not found
                if (!contact) contact = contacts[0];

                console.log('fetched contact data ->', data, 'selected ->', selectedContactId, 'picked ->', contact);
                setProfile(contact || {});
            })
            .catch((err) => {
                // Logic after error
                setError(err.message || String(err));
            })
            .finally(() => {
                // Logic that runs in both cases
                setLoading(false);
            });
    }, [selectedContactId]);

    // Normalize socialLinks into a simple map: { github: url, linkedin: url, ... }
    const socialMap = useMemo(() => {
        const sl = profile?.socialLinks;
        if (!sl) return {};
        if (Array.isArray(sl)) {
            return sl.reduce((acc, item) => {
                if (!item) return acc;
                // item may be { platform, url } or { platform: 'github', url: '...' }
                const platform = item.platform || item.name || '';
                const url = item.url || item.link || item.href || '';
                if (platform && url) acc[platform] = url;
                return acc;
            }, {});
        }
        if (typeof sl === 'object') return sl;
        return {};
    }, [profile]);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    return (
        <section id="contact" className="py-20 px-6 pb-40 bg-muted/30">

            <div className="container mx-auto max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
                    <p className="text-xl text-muted-foreground">
                        Wherever you are in the world, let&apos;s work together on your next
                        project.
                    </p>
                </div>

                <div className="@container">
                    <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8">
                        {/* Contact Info */}
                        <div className="@container/info space-y-6">
                            <h3 className="text-xl @md/info:text-2xl font-semibold mb-6">
                                Contact Information
                            </h3>

                            {profile.email && (
                                <div className="flex items-start gap-3 @md/info:gap-4">
                                    <div className="w-10 h-10 @md/info:w-12 @md/info:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl @md/info:text-2xl">📧</span>
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-semibold mb-1 text-sm @md/info:text-base">
                                            Email
                                        </h4>
                                        <Link
                                            href={`mailto:${profile.email}`}
                                            className="text-muted-foreground hover:text-primary transition-colors text-xs @md/info:text-sm truncate block"
                                        >
                                            {profile.email}
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {profile.phone && (
                                <div className="flex items-start gap-3 @md/info:gap-4">
                                    <div className="w-10 h-10 @md/info:w-12 @md/info:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl @md/info:text-2xl">📱</span>
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-semibold mb-1 text-sm @md/info:text-base">
                                            Phone
                                        </h4>
                                        <Link
                                            href={`tel:${profile.phone}`}
                                            className="text-muted-foreground hover:text-primary transition-colors text-xs @md/info:text-sm"
                                        >
                                            {profile.phone}
                                        </Link>
                                    </div>
                                </div>
                            )}

                            {profile.location && (
                                <div className="flex items-start gap-3 @md/info:gap-4">
                                    <div className="w-10 h-10 @md/info:w-12 @md/info:h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-xl @md/info:text-2xl">📍</span>
                                    </div>
                                    <div className="min-w-0">
                                        <h4 className="font-semibold mb-1 text-sm @md/info:text-base">
                                            Location
                                        </h4>
                                        <p className="text-muted-foreground text-xs @md/info:text-sm">
                                            {profile.location}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {Object.keys(socialMap).length > 0 && (
                                <div className="pt-6">
                                    <h4 className="font-semibold mb-4 text-sm @md/info:text-base">
                                        Follow Me
                                    </h4>
                                    <div className="flex flex-wrap gap-2 @md/info:gap-3">
                                        {/* Render known platforms first for ordering, then any additional */}
                                        {socialMap.github && (
                                            <Link
                                                href={socialMap.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                GitHub
                                            </Link>
                                        )}
                                        {socialMap.linkedin && (
                                            <Link
                                                href={socialMap.linkedin}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                LinkedIn
                                            </Link>
                                        )}
                                        {socialMap.twitter && (
                                            <Link
                                                href={socialMap.twitter}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                Twitter
                                            </Link>
                                        )}
                                        {socialMap.website && (
                                            <Link
                                                href={socialMap.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                Website
                                            </Link>
                                        )}
                                        {socialMap.medium && (
                                            <Link
                                                href={socialMap.medium}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                Medium
                                            </Link>
                                        )}
                                        {socialMap.devto && (
                                            <Link
                                                href={socialMap.devto}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                Dev.to
                                            </Link>
                                        )}
                                        {socialMap.youtube && (
                                            <Link
                                                href={socialMap.youtube}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                            >
                                                YouTube
                                            </Link>
                                        )}

                                        {/* Render any additional social links not in the known list */}
                                        {Object.entries(socialMap)
                                            .filter(([key]) => ![
                                                'github',
                                                'linkedin',
                                                'twitter',
                                                'website',
                                                'medium',
                                                'devto',
                                                'youtube'
                                            ].includes(key))
                                            .map(([platform, url]) => (
                                                <Link
                                                    key={platform}
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="px-3 py-1.5 @md/info:px-4 @md/info:py-2 rounded-lg border hover:bg-accent transition-colors text-xs @md/info:text-sm"
                                                >
                                                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                                                </Link>
                                            ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Contact Form */}
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
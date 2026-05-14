"use client"
import React, {useEffect, useState} from 'react'
import {
    IconBrain,
    IconCode,
    IconMessageCircle,
    IconCloud,
    IconChartBar,
    IconDeviceMobile,
    IconLayout,
    IconApi,
    IconPalette,
    IconCpu,
    IconSparkles,
    IconCheck,
} from "@tabler/icons-react";
import {Star} from "lucide-react";
import {PortableText} from "@portabletext/react";
import {fetchServiceData} from "@/apiData/api";
import {fetchAdminServiceData} from "@/apiData/adminApi";

// map string name -> icon component
const ICON_MAP = {
    IconBrain,
    IconCode,
    IconMessageCircle,
    IconCloud,
    IconChartBar,
    IconDeviceMobile,
    IconLayout,
    IconApi,
    IconPalette,
    IconCpu,
};

// 🔥 Fix pricing array/object mismatch
const getPricingObject = (pricing) => {
    if (!pricing) return null;
    return Array.isArray(pricing) ? pricing[0] : pricing;
};

export default function GetServiceSection() {
    const [services_data, setServices_data] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchAdminServiceData()
            .then((data) => setServices_data(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    const formatPrice = (pricing) => {
        if (!pricing) return null;
        const { startingPrice, priceType, description } = pricing;

        const priceTypeLabels = {
            hourly: "/hour",
            project: "/project",
            monthly: "/month",
            custom: "",
        };

        if (priceType === "custom") {
            return <span className="text-primary font-semibold">Custom Quote</span>;
        }

        return (
            <div>
                {startingPrice && (
                    <span className="text-2xl font-bold text-primary">
                        ${startingPrice.toLocaleString()}
                        {priceType && priceTypeLabels[priceType]}
                    </span>
                )}
                {description && (
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                )}
            </div>
        );
    };

    const featured = services_data.filter((s) => s.featured);
    const regular = services_data.filter((s) => !s.featured);

    return (
        <section id="services" className="py-20 px-6">
            <div className="container mx-auto max-w-6xl">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Services</h2>
                    <p className="text-xl text-muted-foreground">What I can do for you</p>
                </div>

                {/* Featured Services */}
                {featured.length > 0 && (
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                            Featured Services
                        </h3>
                        <div className="@container">
                            <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8">
                                {featured.map((service) => (
                                    <div
                                        key={service.slug?.current || service.title}
                                        className="@container/card bg-card border-2 border-primary/20 rounded-lg p-6 @lg/card:p-8 hover:shadow-xl transition-all hover:scale-[1.02]"
                                    >
                                        {service.icon && (
                                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                                                {React.createElement(ICON_MAP[service.icon] || IconSparkles, { className: "w-6 h-6" })}
                                            </div>
                                        )}

                                        <h3 className="text-xl @md/card:text-2xl font-bold mb-3">
                                            {service.title}
                                        </h3>

                                        {service.shortDescription && (
                                            <p className="text-muted-foreground mb-4 text-base @md/card:text-lg">
                                                {service.shortDescription}
                                            </p>
                                        )}

                                        {service.fullDescription && (
                                            <div className="prose prose-sm dark:prose-invert mb-6">
                                                <PortableText
                                                    value={Array.isArray(service.fullDescription)
                                                        ? service.fullDescription
                                                        : [{ _type: 'block', children: [{ _type: 'span', text: String(service.fullDescription) }]}]
                                                    }
                                                />
                                            </div>
                                        )}

                                        {service.features?.length > 0 && (
                                            <div className="mb-6">
                                                <h4 className="font-semibold mb-3 text-sm @md/card:text-base">
                                                    Key Features:
                                                </h4>
                                                <ul className="space-y-2">
                                                    {service.features.map((feature, idx) => (
                                                        <li key={idx} className="flex items-start gap-2">
                                                            <IconCheck className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                                            <span className="text-muted-foreground text-sm @md/card:text-base">
                                                                {feature}
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 @xs/card:grid-cols-2 gap-4 mb-6 pt-4 border-t">
                                            {service.pricing && (
                                                <div>
                                                    <p className="text-xs @md/card:text-sm text-muted-foreground mb-1">
                                                        Pricing
                                                    </p>
                                                    {formatPrice(getPricingObject(service.pricing))}
                                                </div>
                                            )}
                                            {service.timeline && (
                                                <div>
                                                    <p className="text-xs @md/card:text-sm text-muted-foreground mb-1">
                                                        Timeline
                                                    </p>
                                                    <p className="font-semibold text-sm @md/card:text-base">
                                                        {service.timeline}
                                                    </p>
                                                </div>
                                            )}
                                        </div>

                                        {service.technologies?.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {service.technologies.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-2 py-1 @md/card:px-3 text-xs rounded-full bg-primary/10 text-primary"
                                                    >
                                                        {tech.name}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Regular Services */}
                {regular.length > 0 && (
                    <div>
                        {featured.length > 0 && (
                            <h3 className="text-2xl font-bold mb-6">All Services</h3>
                        )}
                        <div className="@container">
                            <div className="grid grid-cols-1 @2xl:grid-cols-2 @5xl:grid-cols-3 gap-6">
                                {regular.map((service) => (
                                    <div
                                        key={service.slug?.current || service.title}
                                        className="@container/card bg-card border rounded-lg p-6 hover:shadow-lg transition-all hover:scale-105 flex flex-col"
                                    >
                                        {service.icon && (
                                            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                                                {React.createElement(ICON_MAP[service.icon] || IconSparkles, { className: "w-6 h-6" })}
                                            </div>
                                        )}

                                        <h3 className="text-lg @md/card:text-xl font-bold mb-2">
                                            {service.title}
                                        </h3>

                                        {service.shortDescription && (
                                            <p className="text-muted-foreground mb-4 text-sm @md/card:text-base flex-1 line-clamp-3">
                                                {service.shortDescription}
                                            </p>
                                        )}

                                        {service.features?.length > 0 && (
                                            <ul className="space-y-1 mb-4">
                                                {service.features.slice(0, 3).map((feature, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-xs @md/card:text-sm">
                                                        <IconCheck className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                                        <span className="text-muted-foreground line-clamp-2">
                                                            {feature}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        <div className="pt-4 border-t space-y-2">
                                            {service.pricing && (
                                                <div className="text-xs @md/card:text-sm">
                                                    {formatPrice(getPricingObject(service.pricing))}
                                                </div>
                                            )}
                                            {service.timeline && (
                                                <p className="text-xs @md/card:text-sm text-muted-foreground truncate">
                                                    ⏱️ {service.timeline}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

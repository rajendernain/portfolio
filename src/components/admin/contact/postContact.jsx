"use client"

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SocialLinksField from "@/components/admin/hero/postData/SocialLinks";
import { postContactData } from "@/apiData/adminApi";

const initialFormState = {
    email: "",
    phone: "",
    location: "",
};

export default function PostContact() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [socialLinks, setSocialLinks] = React.useState([]);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [status, setStatus] = React.useState(null);

    const handleChange = (event) => {
        const { id, value } = event.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSocialAdd = () => {
        setSocialLinks((prev) => [...prev, { platform: "github", url: "" }]);
    };

    const handleSocialUpdate = (index, field, value) => {
        setSocialLinks((prev) =>
            prev.map((link, i) => (i === index ? { ...link, [field]: value } : link))
        );
    };

    const handleSocialRemove = (index) => {
        setSocialLinks((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus(null);

        const cleanedLinks = socialLinks
            .map((link) => ({
                platform: link.platform?.trim(),
                url: link.url?.trim(),
            }))
            .filter((link) => link.platform && link.url);

        if (cleanedLinks.length === 0) {
            setStatus({ type: "error", message: "Add at least one social link." });
            return;
        }

        setIsSubmitting(true);
        try {
            const payload = {
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                location: formData.location.trim(),
                socialLinks: cleanedLinks,
            };
            const response = await postContactData(payload);
            setStatus({
                type: "success",
                message: response?.message || "Contact data saved.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to save contact data.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4"
        >
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Contact post data</CardTitle>
                    <CardDescription>
                        Enter contact section data
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="contact-post-form" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {status?.message && (
                                <p
                                    className={
                                        status.type === "success"
                                            ? "text-sm text-emerald-600"
                                            : "text-sm text-destructive"
                                    }
                                >
                                    {status.message}
                                </p>
                            )}
                            <div className="grid gap-2">
                                <div className="flex items-center gap-1">
                                    <Label htmlFor="email">Email</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center gap-1">
                                    <Label htmlFor="phone">Phone</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="1234567890"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center gap-1">
                                    <Label htmlFor="location">Location</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="location"
                                    type="text"
                                    placeholder="City, Country"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <SocialLinksField
                                value={socialLinks}
                                onUpdate={handleSocialUpdate}
                                onAdd={handleSocialAdd}
                                onRemove={handleSocialRemove}
                            />
                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button
                        type="submit"
                        form="contact-post-form"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Saving..." : "Submit"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

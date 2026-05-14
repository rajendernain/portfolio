"use client";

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
import { Textarea } from "@/components/ui/textarea";
import SocialLinksField from "@/components/admin/hero/postData/SocialLinks";
import { postHeroData } from "@/apiData/adminApi";

const initialFormState = {
    fullName: "",
    email: "",
    location: "",
    bio: "",
    flipText: "",
    imageFile: null,
};

export default function HeroPostData() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [socialLinks, setSocialLinks] = React.useState([]);
    const [statusMessage, setStatusMessage] = React.useState(null);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    /* ---------------- helpers ---------------- */

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFileChange = async (e) => {
        const file = e.target.files?.[0] || null;
        if (!file) {
            setFormData((prev) => ({ ...prev, imageFile: null }));
            return;
        }
        
        // Show compression in progress
        setStatusMessage({ type: "info", message: "Compressing image..." });
        
        try {
            const { compressImage, validateImageFile } = await import('@/utils/imageCompression');
            
            // Validate first
            const validation = validateImageFile(file);
            if (!validation.valid) {
                setStatusMessage({ type: "error", message: validation.errors[0] });
                setFormData((prev) => ({ ...prev, imageFile: null }));
                return;
            }
            
            // Compress the image
            const compressedFile = await compressImage(file, {
                maxSizeMB: 2,
                maxWidthOrHeight: 1920,
                quality: 0.85
            });
            
            const originalSize = (file.size / (1024 * 1024)).toFixed(2);
            const compressedSize = (compressedFile.size / (1024 * 1024)).toFixed(2);
            
            setFormData((prev) => ({ ...prev, imageFile: compressedFile }));
            setStatusMessage({ 
                type: "success", 
                message: `Image compressed: ${originalSize}MB → ${compressedSize}MB` 
            });
        } catch (error) {
            console.error('Compression error:', error);
            // Fallback to original file if compression fails
            setFormData((prev) => ({ ...prev, imageFile: file }));
            setStatusMessage({ type: "warning", message: "Using original image (compression failed)" });
        }
    };

    const normalizeMultiline = (value) =>
        value
            .split(/[\n,]+/)
            .map((item) => item.trim())
            .filter(Boolean);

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

    /* ---------------- submit ---------------- */

    async function handleSubmit(e) {
        e.preventDefault();
        setStatusMessage(null);

        /* ---- validation ---- */

        const flipTextArray = normalizeMultiline(formData.flipText);
        if (!flipTextArray.length) {
            setStatusMessage({ type: "error", message: "Flip text is required." });
            return;
        }

        const validLinks = socialLinks
            .map((link) => ({
                platform: link.platform?.trim(),
                url: link.url?.trim(),
            }))
            .filter((link) => link.platform && link.url);

        if (!validLinks.length) {
            setStatusMessage({
                type: "error",
                message: "Add at least one social link.",
            });
            return;
        }

        if (
            !formData.fullName ||
            !formData.email ||
            !formData.location ||
            !formData.bio
        ) {
            setStatusMessage({
                type: "error",
                message: "All text fields are required.",
            });
            return;
        }

        if (!formData.imageFile) {
            setStatusMessage({
                type: "error",
                message: "Profile image is required.",
            });
            return;
        }

        /* ---- FormData ---- */

        const fd = new FormData();
        fd.append("fullName", formData.fullName.trim());
        fd.append("email", formData.email.trim());
        fd.append("location", formData.location.trim());
        fd.append("bio", formData.bio.trim());
        fd.append("flipText", JSON.stringify(flipTextArray));
        fd.append("socialLinks", JSON.stringify(validLinks));
        fd.append("file", formData.imageFile);

        /* ---- request ---- */

        setIsSubmitting(true);
        try {
            const res = await postHeroData(fd);
            setStatusMessage({
                type: "success",
                message: res?.message || "Hero data saved successfully.",
            });

            setFormData(initialFormState);
            setSocialLinks([]);
        } catch (err) {
            setStatusMessage({
                type: "error",
                message: err?.message || "Failed to save hero data.",
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    /* ---------------- UI ---------------- */

    return (
        <div className="px-4 lg:px-6">
            <Card>
                <CardHeader>
                    <CardTitle>Hero Post Data</CardTitle>
                    <CardDescription>Enter hero section details</CardDescription>
                </CardHeader>

                <CardContent>
                    <form id="hero-post-form" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
                            {statusMessage && (
                                <p
                                    className={`text-sm ${
                                        statusMessage.type === "success"
                                            ? "text-emerald-600"
                                            : "text-destructive"
                                    }`}
                                >
                                    {statusMessage.message}
                                </p>
                            )}

                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input
                                    id="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="User Dev"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="user@example.com"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="City, Country"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea
                                    id="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                    placeholder="Short professional bio"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="image">Profile Image</Label>
                                <Input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="flipText">Flip Text</Label>
                                <Textarea
                                    id="flipText"
                                    value={formData.flipText}
                                    onChange={handleChange}
                                    placeholder="Comma or line separated"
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
                        form="hero-post-form"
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

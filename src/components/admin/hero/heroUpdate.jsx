"use client"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea";
import * as React from "react";
import SocialLinksField from "@/components/admin/hero/postData/SocialLinks";
import { updateHeroData, fetchAdminHeroData } from "@/apiData/adminApi";

const initialFormState = {
    heroId: "",
    fullName: "",
    email: "",
    location: "",
    bio: "",
    flipText: "",
    imageUrl: "",
};

export default function HeroUpdateData() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [socialLinks, setSocialLinks] = React.useState([]);
    const [imageFile, setImageFile] = React.useState(null);
    const [statusMessage, setStatusMessage] = React.useState(null);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    React.useEffect(() => {
        const fetchCurrentHero = async () => {
            try {
                const data = await fetchAdminHeroData();
                if (data && !Array.isArray(data)) {
                    setFormData({
                        heroId: data.heroId || "",
                        fullName: data.fullName || "",
                        email: data.email || "",
                        location: data.location || "",
                        bio: data.bio || "",
                        flipText: Array.isArray(data.flipText) ? data.flipText.join(", ") : "",
                        imageUrl: data.imageUrl || "",
                    });
                    setSocialLinks(data.socialLinks || []);
                } else if (Array.isArray(data) && data.length > 0) {
                    const firstHero = data[0];
                    setFormData({
                        heroId: firstHero.heroId || "",
                        fullName: firstHero.fullName || "",
                        email: firstHero.email || "",
                        location: firstHero.location || "",
                        bio: firstHero.bio || "",
                        flipText: Array.isArray(firstHero.flipText) ? firstHero.flipText.join(", ") : "",
                        imageUrl: firstHero.imageUrl || "",
                    });
                    setSocialLinks(firstHero.socialLinks || []);
                }
            } catch (err) {
                console.error("Failed to fetch hero data:", err);
            }
        };
        fetchCurrentHero();
    }, []);

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
    };

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const normalizeMultiline = (value) => value
        .split(/[\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean);

    const updateLink = (index, field, val) => {
        setSocialLinks((prev) => {
            const updated = [...prev];
            updated[index] = { ...updated[index], [field]: val };
            return updated;
        });
    };

    const addLink = () => {
        setSocialLinks((prev) => [...prev, { platform: "", url: "" }]);
    };

    const removeLink = (index) => {
        setSocialLinks((prev) => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage(null);

        if (!formData.heroId.trim()) {
            setStatusMessage({ type: "error", message: "Hero ID is required." });
            return;
        }

        const updates = new FormData();
        updates.append("heroId", formData.heroId.trim());

        if (formData.fullName.trim()) updates.append("fullName", formData.fullName.trim());
        if (formData.email.trim()) updates.append("email", formData.email.trim());
        if (formData.location.trim()) updates.append("location", formData.location.trim());
        if (formData.bio.trim()) updates.append("bio", formData.bio.trim());
        if (formData.imageUrl.trim()) updates.append("imageUrl", formData.imageUrl.trim());
        if (imageFile) updates.append("file", imageFile);

        if (formData.flipText.trim()) {
            const flipTextArray = normalizeMultiline(formData.flipText);
            if (flipTextArray.length === 0) {
                setStatusMessage({ type: "error", message: "Flip text is invalid." });
                return;
            }
            updates.append("flipText", JSON.stringify(flipTextArray));
        }

        const cleanedLinks = socialLinks
            .map((link) => ({
                platform: link.platform?.trim(),
                url: link.url?.trim(),
            }))
            .filter((link) => link.platform || link.url);

        const hasInvalidLink = cleanedLinks.some(
            (link) => !link.platform || !link.url
        );
        if (hasInvalidLink) {
            setStatusMessage({
                type: "error",
                message: "Fill all social link fields or remove empty rows.",
            });
            return;
        }
        updates.append("socialLinks", JSON.stringify(cleanedLinks));

        setIsSubmitting(true);
        try {
            const response = await updateHeroData(formData.heroId.trim(), updates);
            setStatusMessage({
                type: "success",
                message: response?.message || "Hero data updated successfully.",
            });
            // Re-fetch to show updated values
            const data = await fetchAdminHeroData();
            if (data && !Array.isArray(data)) {
                setFormData({
                    heroId: data.heroId || "",
                    fullName: data.fullName || "",
                    email: data.email || "",
                    location: data.location || "",
                    bio: data.bio || "",
                    flipText: Array.isArray(data.flipText) ? data.flipText.join(", ") : "",
                    imageUrl: data.imageUrl || "",
                });
                setSocialLinks(data.socialLinks || []);
            } else if (Array.isArray(data) && data.length > 0) {
                const firstHero = data[0];
                setFormData({
                    heroId: firstHero.heroId || "",
                    fullName: firstHero.fullName || "",
                    email: firstHero.email || "",
                    location: firstHero.location || "",
                    bio: firstHero.bio || "",
                    flipText: Array.isArray(firstHero.flipText) ? firstHero.flipText.join(", ") : "",
                    imageUrl: firstHero.imageUrl || "",
                });
                setSocialLinks(firstHero.socialLinks || []);
            }
            setImageFile(null);
            // Reset file input
            const fileInput = document.getElementById("hero-image-upload");
            if (fileInput) fileInput.value = "";
        } catch (err) {
            setStatusMessage({
                type: "error",
                message: err?.message || "Failed to update hero data.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div
            className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card ">
                <CardHeader>
                    <CardTitle>Hero update data</CardTitle>
                    <CardDescription>
                        Update hero section data
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="hero-update-form" onSubmit={handleSubmit}>
                        <div className="grid grid-rows-3 gap-6">
                            {statusMessage?.message && (
                                <p
                                    className={
                                        statusMessage.type === "success"
                                            ? "text-sm text-emerald-600"
                                            : "text-sm text-destructive"
                                    }
                                >
                                    {statusMessage.message}
                                </p>
                            )}
                            <div className="grid gap-2">
                                <Label htmlFor="heroId">Hero ID</Label>
                                <Input
                                    id="heroId"
                                    type="text"
                                    placeholder="hero id"
                                    value={formData.heroId}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input
                                    id="fullName"
                                    type="text"
                                    placeholder="user dev"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    type="text"
                                    placeholder="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Textarea
                                    placeholder="Write a short bio."
                                    id="bio"
                                    value={formData.bio}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="@container w-full grid grid-cols-2 gap-6">
                                <div className="grid w-full max-w-md items-center gap-3">
                                    <Label htmlFor="imageUrl">Image URL (Optional if uploading file)</Label>
                                    <Input
                                        id="imageUrl"
                                        type="url"
                                        placeholder="https://..."
                                        value={formData.imageUrl}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="grid w-full max-w-md items-center gap-3">
                                    <Label htmlFor="hero-image-upload">Upload Hero Image</Label>
                                    <Input
                                        id="hero-image-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="flipText">Flip Text</Label>
                                    <Textarea
                                        placeholder="Comma or line separated."
                                        id="flipText"
                                        value={formData.flipText}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <SocialLinksField
                                value={socialLinks}
                                onUpdate={updateLink}
                                onAdd={addLink}
                                onRemove={removeLink}
                            />

                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button type="submit" form="hero-update-form" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Updating..." : "Update"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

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
import { updateContactData } from "@/apiData/adminApi";

const initialFormState = {
    contactId: "",
    email: "",
    phone: "",
    location: "",
};

export default function UpdateContact() {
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

        const contactId = formData.contactId.trim();
        if (!contactId) {
            setStatus({ type: "error", message: "Contact ID is required." });
            return;
        }

        const updates = {};
        const email = formData.email.trim();
        const phone = formData.phone.trim();
        const location = formData.location.trim();

        if (email) updates.email = email;
        if (phone) updates.phone = phone;
        if (location) updates.location = location;

        const cleanedLinks = socialLinks
            .map((link) => ({
                platform: link.platform?.trim(),
                url: link.url?.trim(),
            }))
            .filter((link) => link.platform && link.url);

        if (cleanedLinks.length > 0) {
            updates.socialLinks = cleanedLinks;
        }

        if (Object.keys(updates).length === 0) {
            setStatus({
                type: "error",
                message: "Add at least one field to update.",
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await updateContactData(contactId, updates);
            setStatus({
                type: "success",
                message: response?.message || "Contact data updated.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to update contact data.",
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
                    <CardTitle>Contact update</CardTitle>
                    <CardDescription>
                        Update contact section data by contactId
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="contact-update-form" onSubmit={handleSubmit}>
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
                                    <Label htmlFor="contactId">Contact ID</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="contactId"
                                    type="text"
                                    placeholder="contactId"
                                    value={formData.contactId}
                                    onChange={handleChange}
                                    required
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
                                <Label htmlFor="phone">Phone</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    placeholder="1234567890"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="location">Location</Label>
                                <Input
                                    id="location"
                                    type="text"
                                    placeholder="City, Country"
                                    value={formData.location}
                                    onChange={handleChange}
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
                        form="contact-update-form"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Updating..." : "Update"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}

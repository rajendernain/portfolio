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
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { bulkUploadAchievements, postAchievementData } from "@/apiData/adminApi";

const initialFormState = {
    title: "",
    type: "",
    issuer: "",
    date: "",
    description: "",
    url: "",
    featured: false,
};

export default function PostAchievement() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [bulkInput, setBulkInput] = React.useState("");
    const [singleStatus, setSingleStatus] = React.useState(null);
    const [bulkStatus, setBulkStatus] = React.useState(null);
    const [isSubmittingSingle, setIsSubmittingSingle] = React.useState(false);
    const [isSubmittingBulk, setIsSubmittingBulk] = React.useState(false);

    const handleChange = (event) => {
        const { id, value } = event.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleFeaturedChange = (value) => {
        setFormData((prev) => ({ ...prev, featured: value === true }));
    };

    const handleSingleSubmit = async (event) => {
        event.preventDefault();
        setSingleStatus(null);

        const parsedDate = new Date(formData.date);
        if (!formData.date || Number.isNaN(parsedDate.getTime())) {
            setSingleStatus({ type: "error", message: "Date is required." });
            return;
        }

        const payload = {
            title: formData.title.trim(),
            type: formData.type.trim(),
            issuer: formData.issuer.trim(),
            date: parsedDate.toISOString(),
            description: formData.description.trim(),
            featured: formData.featured,
        };

        const url = formData.url.trim();
        if (url) {
            payload.url = url;
        }

        setIsSubmittingSingle(true);
        try {
            const response = await postAchievementData(payload);
            setSingleStatus({
                type: "success",
                message: response?.message || "Achievement saved successfully.",
            });
            setFormData(initialFormState);
        } catch (err) {
            setSingleStatus({
                type: "error",
                message: err?.message || "Failed to save achievement data.",
            });
        } finally {
            setIsSubmittingSingle(false);
        }
    };

    const handleBulkSubmit = async (event) => {
        event.preventDefault();
        setBulkStatus(null);

        let parsed;
        try {
            parsed = JSON.parse(bulkInput);
        } catch (err) {
            setBulkStatus({ type: "error", message: "Invalid JSON payload." });
            return;
        }

        const items = Array.isArray(parsed) ? parsed : [parsed];
        if (!items.length) {
            setBulkStatus({ type: "error", message: "Provide at least one achievement." });
            return;
        }

        setIsSubmittingBulk(true);
        try {
            const response = await bulkUploadAchievements(items);
            setBulkStatus({
                type: "success",
                message: response?.message || "Achievements uploaded successfully.",
            });
            setBulkInput("");
        } catch (err) {
            setBulkStatus({
                type: "error",
                message: err?.message || "Failed to bulk upload achievements.",
            });
        } finally {
            setIsSubmittingBulk(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Achievement post data</CardTitle>
                        <CardDescription>
                            Add a single achievement entry
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="achievement-post-form" onSubmit={handleSingleSubmit}>
                            <div className="grid gap-6">
                                {singleStatus?.message && (
                                    <p
                                        className={
                                            singleStatus.type === "success"
                                                ? "text-sm text-emerald-600"
                                                : "text-sm text-destructive"
                                        }
                                    >
                                        {singleStatus.message}
                                    </p>
                                )}
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="title">Title</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="title"
                                        type="text"
                                        placeholder="Achievement title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="type">Type</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="type"
                                        type="text"
                                        placeholder="Award, Certification"
                                        value={formData.type}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="issuer">Issuer</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="issuer"
                                        type="text"
                                        placeholder="Issuer name"
                                        value={formData.issuer}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="date">Date</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="date"
                                        type="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="description">Description</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        id="description"
                                        placeholder="Achievement description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Checkbox
                                        id="featured"
                                        checked={formData.featured}
                                        onCheckedChange={handleFeaturedChange}
                                    />
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="featured">Featured achievement</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="achievement-post-form"
                            className="w-full"
                            disabled={isSubmittingSingle}
                        >
                            {isSubmittingSingle ? "Saving..." : "Submit"}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Bulk upload achievements</CardTitle>
                        <CardDescription>
                            Paste a JSON array of achievements
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="achievement-bulk-form" onSubmit={handleBulkSubmit}>
                            <div className="grid gap-4">
                                {bulkStatus?.message && (
                                    <p
                                        className={
                                            bulkStatus.type === "success"
                                                ? "text-sm text-emerald-600"
                                                : "text-sm text-destructive"
                                        }
                                    >
                                        {bulkStatus.message}
                                    </p>
                                )}
                                <div className="grid gap-2">
                                    <Label htmlFor="bulkPayload">JSON Payload</Label>
                                    <Textarea
                                        id="bulkPayload"
                                        placeholder='[{"title":"Award","type":"Certification","issuer":"Org","date":"2024-01-01T00:00:00.000Z","description":"...","featured":false,"url":"https://..."}]'
                                        value={bulkInput}
                                        onChange={(event) => setBulkInput(event.target.value)}
                                        rows={10}
                                        required
                                    />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="achievement-bulk-form"
                            className="w-full"
                            disabled={isSubmittingBulk}
                        >
                            {isSubmittingBulk ? "Uploading..." : "Upload"}
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}

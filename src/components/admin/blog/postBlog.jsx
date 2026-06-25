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
import { bulkUploadBlogs, postBlogData } from "@/apiData/adminApi";

const initialFormState = {
    title: "",
    category: "",
    excerpt: "",
    tags: "",
    publishedTime: "",
    readTime: "",
    featuredImage: "",
};

export default function PostBlog() {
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

    const handleSingleSubmit = async (event) => {
        event.preventDefault();
        setSingleStatus(null);

        const tags = formData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);

        if (tags.length === 0) {
            setSingleStatus({ type: "error", message: "Tags are required." });
            return;
        }

        const publishedDate = new Date(formData.publishedTime);
        if (!formData.publishedTime || Number.isNaN(publishedDate.getTime())) {
            setSingleStatus({ type: "error", message: "Published time is required." });
            return;
        }

        const readTime = Number(formData.readTime);
        if (!Number.isFinite(readTime) || readTime <= 0) {
            setSingleStatus({ type: "error", message: "Read time must be a number." });
            return;
        }

        const payload = {
            title: formData.title.trim(),
            category: formData.category.trim(),
            excerpt: formData.excerpt.trim(),
            tags,
            publishedTime: publishedDate.toISOString(),
            readTime,
        };

        const featuredImage = formData.featuredImage.trim();
        if (featuredImage) {
            payload.featuredImage = featuredImage;
        }

        setIsSubmittingSingle(true);
        try {
            const response = await postBlogData(payload);
            setSingleStatus({
                type: "success",
                message: response?.message || "Blog saved successfully.",
            });
            setFormData(initialFormState);
        } catch (err) {
            setSingleStatus({
                type: "error",
                message: err?.message || "Failed to save blog data.",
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
            setBulkStatus({ type: "error", message: "Provide at least one blog item." });
            return;
        }

        setIsSubmittingBulk(true);
        try {
            const response = await bulkUploadBlogs(items);
            setBulkStatus({
                type: "success",
                message: response?.message || "Blogs uploaded successfully.",
            });
            setBulkInput("");
        } catch (err) {
            setBulkStatus({
                type: "error",
                message: err?.message || "Failed to bulk upload blogs.",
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
                        <CardTitle>Blog post data</CardTitle>
                        <CardDescription>
                            Add a single blog entry
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="blog-post-form" onSubmit={handleSingleSubmit}>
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
                                        placeholder="Blog title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="category">Category</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="category"
                                        type="text"
                                        placeholder="Category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="excerpt">Excerpt</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        id="excerpt"
                                        placeholder="Short summary"
                                        value={formData.excerpt}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="tags">Tags</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="tags"
                                        type="text"
                                        placeholder="design, ui, ux"
                                        value={formData.tags}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="publishedTime">Published Time</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="publishedTime"
                                        type="datetime-local"
                                        value={formData.publishedTime}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="readTime">Read Time (minutes)</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="readTime"
                                        type="number"
                                        min="1"
                                        step="1"
                                        placeholder="5"
                                        value={formData.readTime}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="featuredImage">Featured Image URL</Label>
                                    <Input
                                        id="featuredImage"
                                        type="text"
                                        placeholder="https://..."
                                        value={formData.featuredImage}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="blog-post-form"
                            className="w-full"
                            disabled={isSubmittingSingle}
                        >
                            {isSubmittingSingle ? "Saving..." : "Submit"}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Bulk upload blogs</CardTitle>
                        <CardDescription>
                            Paste a JSON array of blog entries
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="blog-bulk-form" onSubmit={handleBulkSubmit}>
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
                                        placeholder='[{"title":"Post","category":"Design","excerpt":"...","tags":["ui"],"publishedTime":"2024-01-01T10:00:00.000Z","readTime":5,"featuredImage":"https://..."}]'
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
                            form="blog-bulk-form"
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

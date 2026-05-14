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
import { postProjectData} from "@/apiData/adminApi";

const initialFormState = {
    title: "",
    description: "",
    liveUrl: "",
    category: "",
    technologies: "",
    githubUrl: "",
    coverImage: null,
};

export default function PostProjects() {
    const [formData, setFormData] = React.useState(initialFormState);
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
            
            // Validate compressed file
            if (!compressedFile || !compressedFile.size) {
                throw new Error('Compression produced invalid file');
            }
            
            const originalSize = (file.size / (1024 * 1024)).toFixed(2);
            const compressedSize = (compressedFile.size / (1024 * 1024)).toFixed(2);
            
            console.log('Compressed file:', {
                name: compressedFile.name,
                type: compressedFile.type,
                size: compressedFile.size,
                originalSize,
                compressedSize
            });
            
            setFormData((prev) => ({ ...prev, imageFile: compressedFile }));
            setStatusMessage({ 
                type: "success", 
                message: `Image compressed: ${originalSize}MB → ${compressedSize}MB` 
            });
        } catch (error) {
            console.error('Compression error:', error);
            // Fallback to original file if compression fails
            setFormData((prev) => ({ ...prev, imageFile: file }));
            setStatusMessage({ 
                type: "warning", 
                message: "Using original image (compression failed): " + error.message 
            });
        }
    };

    const normalizeMultiline = (value) =>
        value
            .split(/[\n,]+/)
            .map((item) => item.trim())
            .filter(Boolean);

    /* ---------------- submit ---------------- */

    async function handleSubmit(e) {
        e.preventDefault();
        setStatusMessage(null);

        /* ---- validation ---- */

        const technologiesTextArray = normalizeMultiline(formData.technologies);
        if (!technologiesTextArray.length) {
            setStatusMessage({ type: "error", message: "Technologies are required." });
            return;
        }

        if (
            !formData.title ||
            !formData.description ||
            !formData.category ||
            !formData.githubUrl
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
                message: "Cover image is required.",
            });
            return;
        }
        
        // Final size check before upload
        const fileSizeMB = formData.imageFile.size / (1024 * 1024);
        if (fileSizeMB > 10) {
            setStatusMessage({
                type: "error",
                message: `Image too large (${fileSizeMB.toFixed(2)}MB). Please select a smaller image.`,
            });
            return;
        }

        /* ---- FormData ---- */

        const fd = new FormData();
        fd.append("title", formData.title.trim());
        fd.append("description", formData.description.trim());
        fd.append("liveUrl", formData.liveUrl.trim());
        fd.append("category", formData.category.trim());
        fd.append("githubUrl", formData.githubUrl.trim());
        fd.append("technologies", JSON.stringify(technologiesTextArray));
        // Use "file" as the field name to match backend expectations
        fd.append("file", formData.imageFile);
        
        // Debug: Log FormData contents
        console.log('FormData being sent:', {
            title: fd.get('title'),
            hasFile: !!fd.get('file'),
            fileType: fd.get('file')?.type,
            fileSize: fd.get('file')?.size,
            fileName: fd.get('file')?.name
        });

        /* ---- request ---- */

        setIsSubmitting(true);
        try {
            const res = await postProjectData(fd);
            setStatusMessage({
                type: "success",
                message: res?.message || "Project data saved successfully.",
            });

            setFormData(initialFormState);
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
            <div className="space-y-2 mb-6 mt-6">
                <h1 className="text-3xl font-bold tracking-tight">Create New Project</h1>
                <p className="text-muted-foreground">
                    Add a new project to showcase your work. Fill in the details below and upload a cover image.
                </p>
            </div>
            <Card>
                {/*<CardHeader>*/}
                {/*    <CardTitle>Project Post Data</CardTitle>*/}
                {/*    <CardDescription>Enter project details</CardDescription>*/}
                {/*</CardHeader>*/}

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


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Project Title</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="project title"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Category</Label>
                                <Input
                                    id="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    placeholder="e.g., Web App, Mobile App, API"
                                />
                            </div>
                            </div>

                            {/* GitHub URL and Live URL in a row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="githubUrl">GitHub URL</Label>
                                    <Input
                                        id="githubUrl"
                                        value={formData.githubUrl}
                                        onChange={handleChange}
                                        placeholder="https://github.com/username/repo"
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="liveUrl">Live URL</Label>
                                    <Input
                                        id="liveUrl"
                                        value={formData.liveUrl}
                                        onChange={handleChange}
                                        placeholder="https://yourproject.com"
                                    />
                                </div>
                            </div>



                            {/* Description and Technologies in a row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Project description"
                                        rows={4}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="technologies">Technologies</Label>
                                    <Textarea
                                        id="technologies"
                                        value={formData.technologies}
                                        onChange={handleChange}
                                        placeholder="React, Node.js, MongoDB (comma or newline separated)"
                                        rows={4}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="coverImage">Cover Image</Label>
                                <Input
                                    id="coverImage"
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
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

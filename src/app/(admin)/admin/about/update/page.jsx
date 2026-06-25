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
import {Textarea} from "@/components/ui/textarea";
import * as React from "react";
import { updateAboutData } from "@/apiData/adminApi";

export default function page() {
    const [aboutId, setAboutId] = React.useState("");
    const [title, setTitle] = React.useState("");
    const [description, setDescription] = React.useState("");
    const [statusMessage, setStatusMessage] = React.useState(null);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const normalizeMultiline = (value) => value
        .split(/[\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage(null);

        const updates = {};
        if (title.trim()) {
            updates.title = title.trim();
        }
        if (description.trim()) {
            updates.description = normalizeMultiline(description);
        }

        if (!aboutId.trim()) {
            setStatusMessage({
                type: "error",
                message: "About ID is required.",
            });
            return;
        }

        if (Object.keys(updates).length === 0) {
            setStatusMessage({
                type: "error",
                message: "Provide at least one field to update.",
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await updateAboutData(aboutId.trim(), updates);
            setStatusMessage({
                type: "success",
                message: response?.message || "About data updated successfully.",
            });
            setTitle("");
            setDescription("");
        } catch (err) {
            setStatusMessage({
                type: "error",
                message: err?.message || "Failed to update about data.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className='max-h-screen pt-4'>
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
        <div
            className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card ">
                <CardHeader>
                    <CardTitle>Update about data</CardTitle>
                    <CardDescription>
                        Enter update about section data
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="about-update-form" onSubmit={handleSubmit}>
                        <div className="grid grid-rows-2 gap-6">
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

                            <div className="grid gap-2 max-w-md">
                                <Label htmlFor="aboutId">About_Id</Label>
                                <Input
                                    id="aboutId"
                                    type="text"
                                    placeholder="about id"
                                    value={aboutId}
                                    onChange={(e) => setAboutId(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    type="text"
                                    placeholder="title of about data"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    placeholder="Type your message here."
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button type="submit" form="about-update-form" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Updating..." : "Submit"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
            </div>
        </div>
    )
}

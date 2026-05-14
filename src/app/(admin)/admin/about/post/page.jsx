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
import { postAboutData } from "@/apiData/adminApi";

export default function HeroPostData() {
    const [title, setTitle] = React.useState("");
    const [introduction, setIntroduction] = React.useState("");
    const [myApproach, setMyApproach] = React.useState("");
    const [whatIDo, setWhatIDo] = React.useState("");
    const [additionalInfo, setAdditionalInfo] = React.useState("");
    const [statusMessage, setStatusMessage] = React.useState(null);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatusMessage(null);

        if (!title.trim() || !introduction.trim() || !myApproach.trim() || !whatIDo.trim()) {
            setStatusMessage({
                type: "error",
                message: "Title, Introduction, My Approach, and What I Do are required.",
            });
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await postAboutData({
                title: title.trim(),
                introduction: introduction.trim(),
                myApproach: myApproach.trim(),
                whatIDo: whatIDo.trim(),
                additionalInfo: additionalInfo.trim(),
            });
            setStatusMessage({
                type: "success",
                message: response?.message || "About data saved successfully.",
            });
            setTitle("");
            setIntroduction("");
            setMyApproach("");
            setWhatIDo("");
            setAdditionalInfo("");
        } catch (err) {
            setStatusMessage({
                type: "error",
                message: err?.message || "Failed to save about data.",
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
                    <CardTitle>About Section - Post Data</CardTitle>
                    <CardDescription>
                        Add your professional biography with Introduction, My Approach, What I Do, and additional information
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="about-post-form" onSubmit={handleSubmit}>
                        <div className="grid gap-6">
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
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    type="text"
                                    placeholder="About Me"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="introduction">Introduction</Label>
                                <Textarea
                                    placeholder="Hi! I'm a passionate full-stack developer..."
                                    id="introduction"
                                    value={introduction}
                                    onChange={(e) => setIntroduction(e.target.value)}
                                    rows={4}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="myApproach">My Approach</Label>
                                <Textarea
                                    placeholder="I believe in writing clean, maintainable code..."
                                    id="myApproach"
                                    value={myApproach}
                                    onChange={(e) => setMyApproach(e.target.value)}
                                    rows={4}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="whatIDo">What I Do</Label>
                                <Textarea
                                    placeholder="I specialize in building full-stack applications..."
                                    id="whatIDo"
                                    value={whatIDo}
                                    onChange={(e) => setWhatIDo(e.target.value)}
                                    rows={6}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                                <Textarea
                                    placeholder="When I'm not coding, you'll find me..."
                                    id="additionalInfo"
                                    value={additionalInfo}
                                    onChange={(e) => setAdditionalInfo(e.target.value)}
                                    rows={4}
                                />
                            </div>
                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button type="submit" form="about-post-form" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Submit"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
            </div>
        </div>
    )
}

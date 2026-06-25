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
import { postSkillsData } from "@/apiData/adminApi";
import Link from "next/link";

const initialFormState = {
    technologies: "",
    category: "",
    proficiency: "",
    icon: "",
};

export default function PostSkills() {
    const [skills, setSkills] = React.useState([]);
    const [singleStatus, setSingleStatus] = React.useState(null);
    const [isSubmittingSingle, setIsSubmittingSingle] = React.useState(false);
    const [formData, setFormData] = React.useState(initialFormState);
    const handleChange = (event) => {
        const { id, value } = event.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSingleSubmit = async (event) => {
        event.preventDefault();
        setSingleStatus(null);
        const cleanedSkills = skills
            .map((skill) => ({
                name: skill.name?.trim(),
                category: skill.category?.trim(),
            }));
        const hasSkillInput = skills.length > 0;
        const validSkills = cleanedSkills.filter(
            (skill) => skill.name && skill.category
        );
        if (hasSkillInput && validSkills.length !== cleanedSkills.length) {
            setSingleStatus({
                type: "error",
                message: "Fill all skill fields or remove empty rows.",
            });
            return;
        }

        const payload = {
            technologies: formData.technologies.trim(),
            category: formData.category.trim(),
            proficiency: formData.proficiency.trim(),
            icon: formData.icon.trim(),
        };

        if (validSkills.length > 0) {
            payload.skills = validSkills;
        }

        setIsSubmittingSingle(true);
        try {
            const response = await postSkillsData(payload);
            setSingleStatus({
                type: "success",
                message: response?.message || "Skill saved successfully.",
            });
            setFormData(initialFormState);
            setSkills([]);
        } catch (err) {
            setSingleStatus({
                type: "error",
                message: err?.message || "Failed to save skill data.",
            });
        } finally {
            setIsSubmittingSingle(false);
        }
    };


    return (
        <div className="px-4 lg:px-6">
            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Skills post data</CardTitle>
                        <CardDescription>
                            Add user skills entry
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="skills-post-form" onSubmit={handleSingleSubmit}>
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
                                        <Label htmlFor="technologies">Technologies</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="technologies"
                                        type="text"
                                        placeholder="Technologies e.g, React, Next.js, Node.js, MongoDB, etc."
                                        value={formData.technologies}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="category">Categories</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="category"
                                        type="text"
                                        placeholder="categories e.g, Frontend, Backend, Fullstack, etc."
                                        value={formData.category}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="icon">Icon</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="icon"
                                        type="text"
                                        placeholder="Icon name e.g, react, nextjs, nodejs, mongodb, etc."
                                        value={formData.icon}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="proficiency">Proficiency</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="proficiency"
                                        type="text"
                                        placeholder="proficiency e.g, 60, 50, 40 etc."
                                        value={formData.proficiency}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="skills-post-form"
                            className="w-full"
                            disabled={isSubmittingSingle}
                        >
                            {isSubmittingSingle ? "Saving..." : "Submit"}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Icons Instruction</CardTitle>
                        <CardDescription>
                            where to find the icon name? <br /> and past icons name in the input field. <br />
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                            {/*<div className="grid gap-4">*/}

                                <div className="grid gap-2">
                                    <p className="text-sm text-muted-foreground">to figure out the icon you can find the icon on the given links and then explore and paste in icon fields</p>
                                    <Label htmlFor="bulkPayload">Choose Icons</Label>
                                    <Link href={"https://react-icons.github.io/react-icons/search/#q=si"}>
                                        <span className="text-blue-500 hover:underline">
                                            Click here to find the icon name(si)
                                        </span>
                                    </Link>
                                    <Link href={"https://react-icons.github.io/react-icons/search/#q=tb"}>
                                        <span className="text-blue-500 hover:underline">
                                            Click here to find the icon name(tb)
                                        </span>
                                    </Link>
                                </div>
                            {/*</div>*/}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

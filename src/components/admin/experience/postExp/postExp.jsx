'use client'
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
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {ChevronDownIcon} from "lucide-react";
import { Calendar } from "@/components/ui/calendar"
import {useState} from "react";
import TechnologiesField from "./technologies";
import {NativeSelect, NativeSelectOption} from "@/components/ui/native-select";
import { postExperienceData } from "@/apiData/adminApi";

const initialFormState = {
    company: "",
    position: "",
    employment_type: "",
    location: "",
    description: "",
    responsibilities: "",
    achievements: "",
    status: "",
    category: "",
    startDate: null,
    endDate: null,
};

export default function PostExp() {
    const [formData, setFormData] = useState(initialFormState);
    const [technologies, setTechnologies] = useState([]);
    const [statusMessage, setStatusMessage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [startOpen, setStartOpen] = React.useState(false);
    const [endOpen, setEndOpen] = React.useState(false);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleDateChange = (field, date) => {
        setFormData((prev) => ({ ...prev, [field]: date }));
    };

    const normalizeMultiline = (value) => value
        .split(/[\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean);

    async function handleSubmit(e) {
        e.preventDefault();
        setStatusMessage(null);

        const descriptionItems = normalizeMultiline(formData.description);
        const responsibilitiesItems = normalizeMultiline(formData.responsibilities);
        const achievementsItems = normalizeMultiline(formData.achievements);

        const cleanedTechnologies = technologies.map((tech) => ({
            name: tech.name?.trim(),
            category: tech.category?.trim(),
        }));
        const validTechnologies = cleanedTechnologies.filter(
            (tech) => tech.name && tech.category
        );
        if (technologies.length > 0 && validTechnologies.length !== cleanedTechnologies.length) {
            setStatusMessage({
                type: "error",
                message: "Fill all technology fields or remove empty rows.",
            });
            return;
        }

        if (descriptionItems.length === 0 || responsibilitiesItems.length === 0) {
            setStatusMessage({
                type: "error",
                message: "Description and responsibilities are required.",
            });
            return;
        }

        if (validTechnologies.length === 0) {
            setStatusMessage({
                type: "error",
                message: "Technologies are required.",
            });
            return;
        }

        if (!formData.startDate) {
            setStatusMessage({ type: "error", message: "Start date is required." });
            return;
        }

        if (!formData.status) {
            setStatusMessage({ type: "error", message: "Current status is required." });
            return;
        }

        const isCurrent = formData.status === "working";
        if (!isCurrent && !formData.endDate) {
            setStatusMessage({ type: "error", message: "End date is required." });
            return;
        }

        const payload = {
            company: formData.company.trim(),
            position: formData.position.trim(),
            employment_type: formData.employment_type.trim(),
            location: formData.location.trim(),
            start_date: formData.startDate.toISOString(),
            end_date: formData.endDate ? formData.endDate.toISOString() : undefined,
            current: isCurrent,
            description: descriptionItems,
            responsibilities: responsibilitiesItems,
            achievements: achievementsItems,
            technologies: validTechnologies,
            company_logo: formData.company_logo.trim(),
            category: formData.category.trim(),
        };

        setIsSubmitting(true);
        try {
            const response = await postExperienceData(payload);
            setStatusMessage({
                type: "success",
                message: response?.message || "Experience saved successfully.",
            });
            setFormData(initialFormState);
            setTechnologies([]);
        } catch (err) {
            setStatusMessage({
                type: "error",
                message: err?.message || "Failed to save experience data.",
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (

        <div
            className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            <Card className="@container/card ">
                <CardHeader>
                    <CardTitle>Experience post data</CardTitle>
                    <CardDescription>
                        Enter Experience section data
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form id="experience-form" onSubmit={handleSubmit}>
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
<div className="grid grid-cols-3 gap-6">
                            <div className="grid gap-2">
                                <div className="flex items-center gap-1">
                                    <Label htmlFor="company">Company Name</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="company"
                                    type="text"
                                    placeholder="company name"
                                    value={formData.company}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="grid gap-2">
                                <div className="flex items-center gap-1">
                                    <Label htmlFor="position">Position</Label>
                                    <span className="text-destructive font-bold">*</span>
                                </div>
                                <Input
                                    id="position"
                                    type="text"
                                    placeholder="fullstack engineer"
                                    value={formData.position}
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
            placeholder="location"
            value={formData.location}
            onChange={handleChange}
            required
        />
    </div>

</div>
                            <div className="@container w-full grid grid-cols-3 gap-6">
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="description">Description</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        placeholder="Type description (comma or line separated)."
                                        id="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="responsibilities">Responsibilities</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        placeholder="Your role responsibilities (comma or line separated)."
                                        id="responsibilities"
                                        value={formData.responsibilities}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="achievements">Achievements</Label>
                                    <Textarea
                                        placeholder="Achievements of your role."
                                        id="achievements"
                                        value={formData.achievements}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>



                            {/* calendar  start time and end time*/}

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-6">
                                <div className="grid">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="employment_type">Employment Type</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <NativeSelect
                                        id="employment_type"
                                        value={formData.employment_type}
                                        onChange={handleChange}
                                        required
                                    >
                                        <NativeSelectOption value="">Select type</NativeSelectOption>
                                        <NativeSelectOption value="full-time">Full-time</NativeSelectOption>
                                        <NativeSelectOption value="part-time">Part-time</NativeSelectOption>
                                        <NativeSelectOption value="contract">Contract</NativeSelectOption>
                                        <NativeSelectOption value="internship">Internship</NativeSelectOption>
                                        <NativeSelectOption value="freelance">Freelance</NativeSelectOption>
                                    </NativeSelect>
                                </div>
                                {/* current status */}
                                <div className="grid">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="status">Current Status</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <NativeSelect id="status" value={formData.status} onChange={handleChange} required>
                                        <NativeSelectOption value="">Status</NativeSelectOption>
                                        <NativeSelectOption value="working">Working</NativeSelectOption>
                                        <NativeSelectOption value="not_working">Not working</NativeSelectOption>
                                    </NativeSelect>
                                </div>

                                {/* category */}
                                <div className="grid">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="category">Category</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <NativeSelect id="category" value={formData.category} onChange={handleChange} required>
                                        <NativeSelectOption value="">Category</NativeSelectOption>
                                        <NativeSelectOption value="Software Engineer">Software Engineer</NativeSelectOption>
                                        <NativeSelectOption value="Freelance">Freelance</NativeSelectOption>
                                    </NativeSelect>
                                </div>

                                {/* Start Date Field */}
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1 mb-2">
                                        <Label htmlFor="start_date">Start Date</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Popover open={startOpen} onOpenChange={setStartOpen}>
                                        <PopoverTrigger asChild>
                                            <Button variant="outline" className="w-full justify-between font-normal">
                                                {formData.startDate ? formData.startDate.toLocaleDateString() : "Select date"}
                                                <ChevronDownIcon />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={formData.startDate}
                                                onSelect={(d) => {
                                                    handleDateChange('startDate', d);
                                                    setStartOpen(false);
                                                }}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>

                                {/* End Date Field */}
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1 mb-2">
                                        <Label htmlFor="end_date">End Date</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Popover open={endOpen} onOpenChange={setEndOpen}>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full justify-between font-normal"
                                                disabled={formData.status === 'working'}
                                            >
                                                {formData.endDate ? formData.endDate.toLocaleDateString() : "Select date"}
                                                <ChevronDownIcon />
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={formData.endDate}
                                                onSelect={(d) => {
                                                    handleDateChange('endDate', d);
                                                    setEndOpen(false);
                                                }}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>



                            </div>

                            <TechnologiesField
                                value={technologies}
                                onChange={setTechnologies}
                            />

                        </div>
                    </form>
                </CardContent>
                <CardFooter>
                    <Button type="submit" form="experience-form" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : "Submit"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

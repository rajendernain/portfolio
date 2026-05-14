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
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Plus, Trash } from "lucide-react";
import TechnologiesField from "@/components/admin/experience/postExp/technologies";
import { bulkUploadServices, postServiceData } from "@/apiData/adminApi";

const initialFormState = {
    title: "",
    icon: "",
    shortDescription: "",
    fullDescription: "",
    deliverable: "",
    timeline: "",
    featured: false,
};

function FeaturesField({ value = [], onChange }) {
    const addFeature = () => {
        onChange([...value, ""]);
    };

    const updateFeature = (index, newValue) => {
        const next = [...value];
        next[index] = newValue;
        onChange(next);
    };

    const removeFeature = (index) => {
        onChange(value.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-1">
                <Label className="text-base font-semibold">Features</Label>
                <span className="text-destructive font-bold">*</span>
            </div>
            {value.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                    <Input
                        placeholder="Feature description"
                        value={feature}
                        onChange={(event) => updateFeature(index, event.target.value)}
                    />
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFeature(index)}
                    >
                        <Trash className="size-4 text-destructive" />
                    </Button>
                </div>
            ))}
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addFeature}
                className="flex items-center gap-2"
            >
                <Plus className="size-4" />
                Add Feature
            </Button>
        </div>
    );
}

function PricingField({ value = [], onChange }) {
    const addPricing = () => {
        onChange([
            ...value,
            { startingPrice: "", priceType: "", description: "" },
        ]);
    };

    const updatePricing = (index, field, newValue) => {
        const next = [...value];
        next[index] = { ...next[index], [field]: newValue };
        onChange(next);
    };

    const removePricing = (index) => {
        onChange(value.filter((_, i) => i !== index));
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-1">
                <Label className="text-base font-semibold">Pricing</Label>
                <span className="text-destructive font-bold">*</span>
            </div>
            {value.map((item, index) => (
                <div key={index} className="grid gap-3 border rounded-md p-3">
                    <div className="flex items-center gap-2">
                        <Input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Starting price"
                            value={item.startingPrice}
                            onChange={(event) =>
                                updatePricing(index, "startingPrice", event.target.value)
                            }
                        />
                        <NativeSelect
                            value={item.priceType}
                            onChange={(event) =>
                                updatePricing(index, "priceType", event.target.value)
                            }
                        >
                            <NativeSelectOption value="">Price Type</NativeSelectOption>
                            <NativeSelectOption value="hourly">Hourly</NativeSelectOption>
                            <NativeSelectOption value="project">Project</NativeSelectOption>
                            <NativeSelectOption value="monthly">Monthly</NativeSelectOption>
                            <NativeSelectOption value="custom">Custom</NativeSelectOption>
                        </NativeSelect>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removePricing(index)}
                        >
                            <Trash className="size-4 text-destructive" />
                        </Button>
                    </div>
                    <Textarea
                        placeholder="Pricing description"
                        value={item.description}
                        onChange={(event) =>
                            updatePricing(index, "description", event.target.value)
                        }
                    />
                </div>
            ))}
            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addPricing}
                className="flex items-center gap-2"
            >
                <Plus className="size-4" />
                Add Pricing
            </Button>
        </div>
    );
}

export default function PostService() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [features, setFeatures] = React.useState([]);
    const [technologies, setTechnologies] = React.useState([]);
    const [pricing, setPricing] = React.useState([]);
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

        const cleanedFeatures = features
            .map((item) => item.trim())
            .filter(Boolean);
        if (cleanedFeatures.length === 0) {
            setSingleStatus({ type: "error", message: "Add at least one feature." });
            return;
        }

        const cleanedPricing = pricing.map((item) => ({
            startingPrice: Number(item.startingPrice),
            priceType: item.priceType?.trim(),
            description: item.description?.trim(),
        }));
        const pricingMissing = cleanedPricing.some(
            (item) =>
                !Number.isFinite(item.startingPrice) ||
                item.startingPrice <= 0 ||
                !item.priceType ||
                !item.description
        );
        if (cleanedPricing.length === 0 || pricingMissing) {
            setSingleStatus({
                type: "error",
                message: "Add valid pricing details.",
            });
            return;
        }

        const cleanedTechnologies = technologies
            .map((tech) => ({
                name: tech.name?.trim(),
                category: tech.category?.trim(),
            }));
        const hasTechInput = technologies.length > 0;
        const validTechnologies = cleanedTechnologies.filter(
            (tech) => tech.name && tech.category
        );
        if (hasTechInput && validTechnologies.length !== cleanedTechnologies.length) {
            setSingleStatus({
                type: "error",
                message: "Fill all technology fields or remove empty rows.",
            });
            return;
        }

        const payload = {
            title: formData.title.trim(),
            icon: formData.icon.trim(),
            shortDescription: formData.shortDescription.trim(),
            fullDescription: formData.fullDescription.trim(),
            features: cleanedFeatures,
            deliverable: formData.deliverable.trim(),
            pricing: cleanedPricing,
            timeline: formData.timeline.trim(),
            featured: formData.featured,
        };
        if (validTechnologies.length > 0) {
            payload.technologies = validTechnologies;
        }

        setIsSubmittingSingle(true);
        try {
            const response = await postServiceData(payload);
            setSingleStatus({
                type: "success",
                message: response?.message || "Service saved successfully.",
            });
            setFormData(initialFormState);
            setFeatures([]);
            setTechnologies([]);
            setPricing([]);
        } catch (err) {
            setSingleStatus({
                type: "error",
                message: err?.message || "Failed to save service data.",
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
            setBulkStatus({ type: "error", message: "Provide at least one service." });
            return;
        }

        setIsSubmittingBulk(true);
        try {
            const response = await bulkUploadServices(items);
            setBulkStatus({
                type: "success",
                message: response?.message || "Services uploaded successfully.",
            });
            setBulkInput("");
        } catch (err) {
            setBulkStatus({
                type: "error",
                message: err?.message || "Failed to bulk upload services.",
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
                        <CardTitle>Service post data</CardTitle>
                        <CardDescription>
                            Add a single service entry
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="service-post-form" onSubmit={handleSingleSubmit}>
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
                                        placeholder="Service title"
                                        value={formData.title}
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
                                        placeholder="IconBrain"
                                        value={formData.icon}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="shortDescription">Short Description</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        id="shortDescription"
                                        placeholder="Short summary"
                                        value={formData.shortDescription}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="fullDescription">Full Description</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Textarea
                                        id="fullDescription"
                                        placeholder="Detailed description"
                                        value={formData.fullDescription}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <FeaturesField value={features} onChange={setFeatures} />
                                <TechnologiesField
                                    value={technologies}
                                    onChange={setTechnologies}
                                />
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="deliverable">Deliverable</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="deliverable"
                                        type="text"
                                        placeholder="Deliverable details"
                                        value={formData.deliverable}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <PricingField value={pricing} onChange={setPricing} />
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="timeline">Timeline</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="timeline"
                                        type="text"
                                        placeholder="e.g. 2-4 weeks"
                                        value={formData.timeline}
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
                                        <Label htmlFor="featured">Featured service</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="service-post-form"
                            className="w-full"
                            disabled={isSubmittingSingle}
                        >
                            {isSubmittingSingle ? "Saving..." : "Submit"}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Bulk upload services</CardTitle>
                        <CardDescription>
                            Paste a JSON array of service entries
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="service-bulk-form" onSubmit={handleBulkSubmit}>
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
                                        placeholder='[{"title":"Design","icon":"IconPalette","shortDescription":"...","fullDescription":"...","features":["Feature"],"technologies":[{"name":"Figma","category":"Design"}],"deliverable":"Brand kit","pricing":[{"startingPrice":500,"priceType":"project","description":"Fixed scope"}],"timeline":"2 weeks","featured":true}]'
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
                            form="service-bulk-form"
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

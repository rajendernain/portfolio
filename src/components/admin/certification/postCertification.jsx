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
import { bulkUploadCertifications, postCertificationData } from "@/apiData/adminApi";
import TechnologiesField from "@/components/admin/experience/postExp/technologies";

const initialFormState = {
    name: "",
    issuer: "",
    issueDate: "",
    expiryDate: "",
    credentialId: "",
    credentialUrl: "",
    description: "",
};

export default function PostCertification() {
    const [formData, setFormData] = React.useState(initialFormState);
    const [skills, setSkills] = React.useState([]);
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

        const parsedIssueDate = new Date(formData.issueDate);
        if (!formData.issueDate || Number.isNaN(parsedIssueDate.getTime())) {
            setSingleStatus({ type: "error", message: "Issue date is required." });
            return;
        }

        let parsedExpiryDate = null;
        if (formData.expiryDate) {
            parsedExpiryDate = new Date(formData.expiryDate);
            if (Number.isNaN(parsedExpiryDate.getTime())) {
                setSingleStatus({ type: "error", message: "Expiry date is invalid." });
                return;
            }
        }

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
            name: formData.name.trim(),
            issuer: formData.issuer.trim(),
            issueDate: parsedIssueDate.toISOString(),
            credentialId: formData.credentialId.trim(),
            credentialUrl: formData.credentialUrl.trim(),
            description: formData.description.trim(),
        };

        if (validSkills.length > 0) {
            payload.skills = validSkills;
        }

        if (parsedExpiryDate) {
            payload.expiryDate = parsedExpiryDate.toISOString();
        }

        setIsSubmittingSingle(true);
        try {
            const response = await postCertificationData(payload);
            setSingleStatus({
                type: "success",
                message: response?.message || "Certification saved successfully.",
            });
            setFormData(initialFormState);
            setSkills([]);
        } catch (err) {
            setSingleStatus({
                type: "error",
                message: err?.message || "Failed to save certification data.",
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
            setBulkStatus({ type: "error", message: "Provide at least one certification." });
            return;
        }

        setIsSubmittingBulk(true);
        try {
            const response = await bulkUploadCertifications(items);
            setBulkStatus({
                type: "success",
                message: response?.message || "Certifications uploaded successfully.",
            });
            setBulkInput("");
        } catch (err) {
            setBulkStatus({
                type: "error",
                message: err?.message || "Failed to bulk upload certifications.",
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
                        <CardTitle>Certification post data</CardTitle>
                        <CardDescription>
                            Add a single certification entry
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="cert-post-form" onSubmit={handleSingleSubmit}>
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
                                        <Label htmlFor="name">Name</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="name"
                                        type="text"
                                        placeholder="Certification name"
                                        value={formData.name}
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
                                        placeholder="Issuing organization"
                                        value={formData.issuer}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="issueDate">Issue Date</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="issueDate"
                                        type="date"
                                        value={formData.issueDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="expiryDate">Expiry Date</Label>
                                    <Input
                                        id="expiryDate"
                                        type="date"
                                        value={formData.expiryDate}
                                        onChange={handleChange}
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="credentialId">Credential ID</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="credentialId"
                                        type="text"
                                        placeholder="Credential ID"
                                        value={formData.credentialId}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center gap-1">
                                        <Label htmlFor="credentialUrl">Credential URL</Label>
                                        <span className="text-destructive font-bold">*</span>
                                    </div>
                                    <Input
                                        id="credentialUrl"
                                        type="text"
                                        placeholder="https://..."
                                        value={formData.credentialUrl}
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
                                        placeholder="Certification description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Skills</Label>
                                    <TechnologiesField value={skills} onChange={setSkills} />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter>
                        <Button
                            type="submit"
                            form="cert-post-form"
                            className="w-full"
                            disabled={isSubmittingSingle}
                        >
                            {isSubmittingSingle ? "Saving..." : "Submit"}
                        </Button>
                    </CardFooter>
                </Card>

                <Card className="@container/card">
                    <CardHeader>
                        <CardTitle>Bulk upload certifications</CardTitle>
                        <CardDescription>
                            Paste a JSON array of certifications
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form id="cert-bulk-form" onSubmit={handleBulkSubmit}>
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
                                        placeholder='[{"name":"Course","issuer":"Org","issueDate":"2024-01-01T00:00:00.000Z","credentialId":"ABC","credentialUrl":"https://...","skills":[{"name":"React","category":"Frontend"}]}]'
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
                            form="cert-bulk-form"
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

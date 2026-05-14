"use client"

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    deleteExperienceData,
    fetchAdminExperienceData,
} from "@/apiData/adminApi";

export default function DeleteExperience() {
    const [experiences, setExperiences] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedExperience, setSelectedExperience] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminExperienceData()
            .then((data) => setExperiences(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const formatMonthYear = (date) => {
        if (!date) return "N/A";
        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) return "N/A";
        return parsed.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    const formatEndDate = (date, isCurrent) => {
        if (isCurrent) return "Present";
        return formatMonthYear(date);
    };

    const openDialog = (experience) => {
        setSelectedExperience(experience);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedExperience(null);
        }
    };

    const buildDeletePayload = (experience) => {
        if (experience?.experienceId && experience?.categoryId) {
            return {
                experienceId: experience.experienceId,
                categoryId: experience.categoryId,
            };
        }
        return null;
    };

    const handleConfirmDelete = async () => {
        if (!selectedExperience) {
            return;
        }

        const payload = buildDeletePayload(selectedExperience);
        if (!payload) {
            setStatus({
                type: "error",
                message: "Experience ID and category ID are required.",
            });
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteExperienceData(payload);
            setExperiences((prev) =>
                prev.filter(
                    (item) =>
                        !(
                            item.experienceId === payload.experienceId &&
                            item.categoryId === payload.categoryId
                        )
                )
            );
            setStatus({
                type: "success",
                message: response?.message || "Experience deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete experience.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete experience</CardTitle>
                    <CardDescription>
                        Select an experience entry and confirm deletion
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4">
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
                        {loading && (
                            <p className="text-sm text-muted-foreground">Loading...</p>
                        )}
                        {!loading && error && (
                            <p className="text-sm text-destructive">{error}</p>
                        )}
                        {!loading && !error && experiences.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                No experience data found.
                            </p>
                        )}
                        {!loading && !error && experiences.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Company</TableHead>
                                        <TableHead>Position</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Start</TableHead>
                                        <TableHead>End</TableHead>
                                        <TableHead>Current</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {experiences.map((experience) => (
                                        <TableRow
                                            key={
                                                experience.experienceId ||
                                                `${experience.company}-${experience.position}`
                                            }
                                        >
                                            <TableCell className="max-w-[200px] truncate">
                                                {experience.company || "N/A"}
                                            </TableCell>
                                            <TableCell className="max-w-[200px] truncate">
                                                {experience.position || "N/A"}
                                            </TableCell>
                                            <TableCell>
                                                {experience.employment_type || "N/A"}
                                            </TableCell>
                                            <TableCell className="max-w-[160px] truncate">
                                                {experience.location || "N/A"}
                                            </TableCell>
                                            <TableCell>
                                                {formatMonthYear(experience.start_date)}
                                            </TableCell>
                                            <TableCell>
                                                {formatEndDate(
                                                    experience.end_date,
                                                    experience.current
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {experience.current ? "Yes" : "No"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(experience)}
                                                    disabled={isDeleting}
                                                >
                                                    Delete
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={dialogOpen} onOpenChange={handleDialogChange}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete experience?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedExperience?.position ||
                                    selectedExperience?.company ||
                                    "this experience"}
                            </span>
                            . This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={isDeleting}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleConfirmDelete}
                            disabled={isDeleting}
                        >
                            {isDeleting ? "Deleting..." : "Yes, delete"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

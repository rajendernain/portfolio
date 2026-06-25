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
    deleteEducationData,
    fetchAdminEducationData,
} from "@/apiData/adminApi";

export default function DeleteEducation() {
    const [education, setEducation] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedEducation, setSelectedEducation] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminEducationData()
            .then((data) => setEducation(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const getUserId = (item) => {
        if (!item?.userid) return "";
        if (typeof item.userid === "string") return item.userid;
        if (typeof item.userid === "object" && item.userid._id) {
            return String(item.userid._id);
        }
        return String(item.userid);
    };

    const formatDate = (date, isCurrent) => {
        if (isCurrent) return "Present";
        if (!date) return "—";
        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) return "—";
        return parsed.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
        });
    };

    const openDialog = (item) => {
        setSelectedEducation(item);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedEducation(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedEducation) return;

        const userid = getUserId(selectedEducation);
        if (!userid) {
            setStatus({
                type: "error",
                message: "User ID is missing for this education entry.",
            });
            return;
        }

        const payload = {};
        if (selectedEducation.degree) {
            payload.degree = selectedEducation.degree;
        }
        if (selectedEducation.fieldOfStudy) {
            payload.fieldOfStudy = selectedEducation.fieldOfStudy;
        }
        if (!payload.degree && !payload.fieldOfStudy) {
            setStatus({
                type: "error",
                message: "Degree or field of study is required to delete.",
            });
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteEducationData(userid, payload);
            setEducation((prev) =>
                prev.filter(
                    (item) => item.educationId !== selectedEducation.educationId
                )
            );
            setStatus({
                type: "success",
                message: response?.message || "Education deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete education.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete education</CardTitle>
                    <CardDescription>
                        Select an education entry and confirm deletion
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
                        {loading && <p className="text-sm text-muted-foreground">Loading...</p>}
                        {!loading && error && (
                            <p className="text-sm text-destructive">{error}</p>
                        )}
                        {!loading && !error && education.length === 0 && (
                            <p className="text-sm text-muted-foreground">No education data found.</p>
                        )}
                        {!loading && !error && education.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Institution</TableHead>
                                        <TableHead>Degree</TableHead>
                                        <TableHead>Field</TableHead>
                                        <TableHead>Start</TableHead>
                                        <TableHead>End</TableHead>
                                        <TableHead>Current</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {education.map((item) => (
                                        <TableRow key={item.educationId || item.degree}>
                                            <TableCell className="max-w-[200px] truncate">
                                                {item.institution || "—"}
                                            </TableCell>
                                            <TableCell>{item.degree || "—"}</TableCell>
                                            <TableCell>{item.fieldOfStudy || "—"}</TableCell>
                                            <TableCell>{formatDate(item.start_date, false)}</TableCell>
                                            <TableCell>{formatDate(item.end_date, item.current)}</TableCell>
                                            <TableCell>{item.current ? "Yes" : "No"}</TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(item)}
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
                        <AlertDialogTitle>Delete education?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedEducation?.degree || "this education entry"}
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

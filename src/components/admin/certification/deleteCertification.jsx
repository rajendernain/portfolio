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
    deleteCertificationData,
    fetchAdminCertificationData,
} from "@/apiData/adminApi";

export default function DeleteCertification() {
    const [certifications, setCertifications] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedCertification, setSelectedCertification] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminCertificationData()
            .then((data) => setCertifications(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const formatDate = (date) => {
        if (!date) return "—";
        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) return "—";
        return parsed.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const openDialog = (certification) => {
        setSelectedCertification(certification);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedCertification(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedCertification) return;

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteCertificationData({
                certificationId: selectedCertification.certificationId,
            });
            setCertifications((prev) =>
                prev.filter(
                    (cert) => cert.certificationId !== selectedCertification.certificationId
                )
            );
            setStatus({
                type: "success",
                message: response?.message || "Certification deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete certification.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete certification</CardTitle>
                    <CardDescription>
                        Select a certification and confirm deletion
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
                        {!loading && !error && certifications.length === 0 && (
                            <p className="text-sm text-muted-foreground">No certifications found.</p>
                        )}
                        {!loading && !error && certifications.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Name</TableHead>
                                        <TableHead>Issuer</TableHead>
                                        <TableHead>Issue Date</TableHead>
                                        <TableHead>Expiry Date</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {certifications.map((cert) => (
                                        <TableRow key={cert.certificationId || cert.credentialId}>
                                            <TableCell className="max-w-[220px] truncate">
                                                {cert.name || "Untitled"}
                                            </TableCell>
                                            <TableCell>{cert.issuer || "—"}</TableCell>
                                            <TableCell>{formatDate(cert.issueDate)}</TableCell>
                                            <TableCell>{formatDate(cert.expiryDate)}</TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(cert)}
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
                        <AlertDialogTitle>Delete certification?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedCertification?.name || "this certification"}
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

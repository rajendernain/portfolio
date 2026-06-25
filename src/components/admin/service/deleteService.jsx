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
import { deleteServiceData, fetchAdminServiceData } from "@/apiData/adminApi";

export default function DeleteService() {
    const [services, setServices] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedService, setSelectedService] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminServiceData()
            .then((data) => setServices(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const getUserId = (service) => {
        if (!service?.userid) return "";
        if (typeof service.userid === "string") return service.userid;
        if (typeof service.userid === "object" && service.userid._id) {
            return String(service.userid._id);
        }
        return String(service.userid);
    };

    const formatPricing = (pricing) => {
        if (!pricing || !Array.isArray(pricing) || pricing.length === 0) {
            return "—";
        }
        const entry = pricing[0];
        if (!entry?.startingPrice) {
            return "—";
        }
        return `$${entry.startingPrice}`;
    };

    const openDialog = (service) => {
        setSelectedService(service);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedService(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedService) {
            return;
        }

        const userid = getUserId(selectedService);
        if (!userid) {
            setStatus({
                type: "error",
                message: "User ID is missing for this service.",
            });
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteServiceData(userid, {
                serviceId: selectedService.serviceId,
                title: selectedService.title,
            });
            setServices((prev) =>
                prev.filter((service) => service.serviceId !== selectedService.serviceId)
            );
            setStatus({
                type: "success",
                message: response?.message || "Service deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete service.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete service</CardTitle>
                    <CardDescription>
                        Select a service and confirm deletion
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
                        {!loading && !error && services.length === 0 && (
                            <p className="text-sm text-muted-foreground">No services found.</p>
                        )}
                        {!loading && !error && services.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Timeline</TableHead>
                                        <TableHead>Pricing</TableHead>
                                        <TableHead>Featured</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {services.map((service) => (
                                        <TableRow key={service.serviceId || service.title}>
                                            <TableCell className="max-w-[220px] truncate">
                                                {service.title || "Untitled"}
                                            </TableCell>
                                            <TableCell>{service.timeline || "—"}</TableCell>
                                            <TableCell>{formatPricing(service.pricing)}</TableCell>
                                            <TableCell>
                                                {service.featured ? "Yes" : "No"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(service)}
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
                        <AlertDialogTitle>Delete service?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedService?.title || "this service"}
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

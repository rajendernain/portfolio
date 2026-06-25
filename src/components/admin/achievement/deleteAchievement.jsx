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
    deleteAchievementData,
    fetchAdminAchievementData,
} from "@/apiData/adminApi";

export default function DeleteAchievement() {
    const [achievements, setAchievements] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedAchievement, setSelectedAchievement] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminAchievementData()
            .then((data) => setAchievements(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const getUserId = (achievement) => {
        if (!achievement?.userid) return "";
        if (typeof achievement.userid === "string") return achievement.userid;
        if (typeof achievement.userid === "object" && achievement.userid._id) {
            return String(achievement.userid._id);
        }
        return String(achievement.userid);
    };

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

    const openDialog = (achievement) => {
        setSelectedAchievement(achievement);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedAchievement(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedAchievement) return;

        const userid = getUserId(selectedAchievement);
        if (!userid) {
            setStatus({
                type: "error",
                message: "User ID is missing for this achievement.",
            });
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteAchievementData(userid, {
                achievementId: selectedAchievement.achievementId,
                title: selectedAchievement.title,
            });
            setAchievements((prev) =>
                prev.filter(
                    (achievement) =>
                        achievement.achievementId !== selectedAchievement.achievementId
                )
            );
            setStatus({
                type: "success",
                message: response?.message || "Achievement deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete achievement.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete achievement</CardTitle>
                    <CardDescription>
                        Select an achievement and confirm deletion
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
                        {!loading && !error && achievements.length === 0 && (
                            <p className="text-sm text-muted-foreground">No achievements found.</p>
                        )}
                        {!loading && !error && achievements.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead>Issuer</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Featured</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {achievements.map((achievement) => (
                                        <TableRow
                                            key={
                                                achievement.achievementId ||
                                                achievement.title
                                            }
                                        >
                                            <TableCell className="max-w-[220px] truncate">
                                                {achievement.title || "Untitled"}
                                            </TableCell>
                                            <TableCell>{achievement.type || "—"}</TableCell>
                                            <TableCell>{achievement.issuer || "—"}</TableCell>
                                            <TableCell>{formatDate(achievement.date)}</TableCell>
                                            <TableCell>
                                                {achievement.featured ? "Yes" : "No"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(achievement)}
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
                        <AlertDialogTitle>Delete achievement?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedAchievement?.title || "this achievement"}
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

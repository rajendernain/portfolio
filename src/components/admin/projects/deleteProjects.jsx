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
    deleteProjectData,
    getProjectData,
} from "@/apiData/adminApi";
import Image from "next/image";

export default function DeleteProjects() {
    const [projects, setProjects] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedProject, setSelectedProject] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        getProjectData()
            .then((data) => {
                // Parse technologies if needed
                const normalizedData = data.map(project => {
                    let technologies = project.technologies;
                    
                    if (Array.isArray(technologies) && technologies.length > 0 && typeof technologies[0] === 'string') {
                        try {
                            technologies = JSON.parse(technologies[0]);
                        } catch (e) {
                            console.warn('Could not parse technologies:', e);
                        }
                    }
                    
                    return {
                        ...project,
                        technologies
                    };
                });
                setProjects(normalizedData);
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const openDialog = (item) => {
        setSelectedProject(item);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedProject(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedProject) return;

        if (!selectedProject.projectId) {
            setStatus({
                type: "error",
                message: "Project ID is missing for this project.",
            });
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteProjectData(selectedProject.projectId);
            setProjects((prev) =>
                prev.filter(
                    (item) => item.projectId !== selectedProject.projectId
                )
            );
            setStatus({
                type: "success",
                message: response?.message || "Project deleted successfully.",
            });
            setDialogOpen(false);
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete project.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete Project</CardTitle>
                    <CardDescription>
                        Select a project and confirm deletion. Note: Both the project record and its cover image will be permanently deleted.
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
                        {!loading && !error && projects.length === 0 && (
                            <p className="text-sm text-muted-foreground">No projects found.</p>
                        )}
                        {!loading && !error && projects.length > 0 && (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Cover</TableHead>
                                            <TableHead>Title</TableHead>
                                            <TableHead>Category</TableHead>
                                            <TableHead>Technologies</TableHead>
                                            <TableHead className="text-right">Action</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {projects.map((item) => (
                                            <TableRow key={item.projectId || item._id}>
                                                <TableCell>
                                                    {item.coverImage ? (
                                                        <div className="relative w-16 h-16 rounded overflow-hidden">
                                                            <Image 
                                                                src={item.coverImage} 
                                                                alt={item.title}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                    ) : (
                                                        <div className="w-16 h-16 rounded bg-muted flex items-center justify-center">
                                                            <span className="text-xs text-muted-foreground">No image</span>
                                                        </div>
                                                    )}
                                                </TableCell>
                                                <TableCell className="max-w-[200px] truncate font-medium">
                                                    {item.title || "—"}
                                                </TableCell>
                                                <TableCell>
                                                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                                                        {item.category || "—"}
                                                    </span>
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                        {item.technologies && Array.isArray(item.technologies) && item.technologies.length > 0 ? (
                                                            <>
                                                                {item.technologies.slice(0, 3).map((tech, idx) => (
                                                                    <span key={idx} className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-muted">
                                                                        {tech}
                                                                    </span>
                                                                ))}
                                                                {item.technologies.length > 3 && (
                                                                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-muted">
                                                                        +{item.technologies.length - 3}
                                                                    </span>
                                                                )}
                                                            </>
                                                        ) : (
                                                            <span className="text-muted-foreground text-xs">—</span>
                                                        )}
                                                    </div>
                                                </TableCell>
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
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            <AlertDialog open={dialogOpen} onOpenChange={handleDialogChange}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete project?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedProject?.title || "this project"}
                            </span>
                            {" "}and its cover image from ImageKit storage. This action cannot be undone.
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

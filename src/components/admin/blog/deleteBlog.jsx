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
import { deleteBlogData, fetchAdminBlogData } from "@/apiData/adminApi";

export default function DeleteBlog() {
    const [blogs, setBlogs] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [status, setStatus] = React.useState(null);
    const [selectedBlog, setSelectedBlog] = React.useState(null);
    const [dialogOpen, setDialogOpen] = React.useState(false);
    const [isDeleting, setIsDeleting] = React.useState(false);

    React.useEffect(() => {
        fetchAdminBlogData()
            .then((data) => setBlogs(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const formatDate = (date) => {
        if (!date) {
            return "—";
        }
        const parsed = new Date(date);
        if (Number.isNaN(parsed.getTime())) {
            return "—";
        }
        return parsed.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const openDialog = (blog) => {
        setSelectedBlog(blog);
        setDialogOpen(true);
    };

    const handleDialogChange = (open) => {
        setDialogOpen(open);
        if (!open) {
            setSelectedBlog(null);
        }
    };

    const handleConfirmDelete = async () => {
        if (!selectedBlog) {
            return;
        }

        setIsDeleting(true);
        setStatus(null);
        try {
            const response = await deleteBlogData({
                blogId: selectedBlog.blogId,
                title: selectedBlog.title,
            });
            setBlogs((prev) =>
                prev.filter((blog) => blog.blogId !== selectedBlog.blogId)
            );
            setStatus({
                type: "success",
                message: response?.message || "Blog deleted successfully.",
            });
        } catch (err) {
            setStatus({
                type: "error",
                message: err?.message || "Failed to delete blog.",
            });
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="px-4 lg:px-6">
            <Card className="@container/card">
                <CardHeader>
                    <CardTitle>Delete blog</CardTitle>
                    <CardDescription>
                        Select a blog and confirm deletion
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
                        {!loading && !error && blogs.length === 0 && (
                            <p className="text-sm text-muted-foreground">No blogs found.</p>
                        )}
                        {!loading && !error && blogs.length > 0 && (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Title</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Published</TableHead>
                                        <TableHead>Read Time</TableHead>
                                        <TableHead>Tags</TableHead>
                                        <TableHead className="text-right">Action</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {blogs.map((blog) => (
                                        <TableRow key={blog.blogId || blog.slug || blog.title}>
                                            <TableCell className="max-w-[240px] truncate">
                                                {blog.title || "Untitled"}
                                            </TableCell>
                                            <TableCell>{blog.category || "—"}</TableCell>
                                            <TableCell>{formatDate(blog.publishedTime)}</TableCell>
                                            <TableCell>
                                                {blog.readTime ? `${blog.readTime} min` : "—"}
                                            </TableCell>
                                            <TableCell className="max-w-[200px] truncate">
                                                {Array.isArray(blog.tags) && blog.tags.length > 0
                                                    ? blog.tags.join(", ")
                                                    : "—"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    type="button"
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => openDialog(blog)}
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
                        <AlertDialogTitle>Delete blog?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete{" "}
                            <span className="font-medium text-foreground">
                                {selectedBlog?.title || "this blog"}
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

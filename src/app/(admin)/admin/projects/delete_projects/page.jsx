import DeleteProjects from "@/components/admin/projects/deleteProjects";

export const metadata = {
    title: "Delete Projects | Admin Dashboard",
    description: "Delete projects from your portfolio",
};

export default function DeleteProjectsPage() {
    return (
        <div className="max-h-screen pt-4">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <DeleteProjects />
            </div>
        </div>
    );
}

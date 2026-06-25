import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import { ApiError } from "@/utils/apiError";
import ProjectSchema from "@/models/portfolio/project.model";
import { getImageKitClient } from "@/utils/imagekit/client";

export async function DELETE(request) {
    try {
        await connectionDb();
        await EnsureAdmin(request);

        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            throw ApiError.from(request, 401, "Unauthorized");
        }

        // ✅ ONLY projectId from frontend
        const { projectId } = await request.json();
        if (!projectId) {
            throw ApiError.from(request, 400, "projectId is required");
        }

        // 🔍 Find project
        const project = await ProjectSchema.findOne({projectId});
        if (!project) {
            throw ApiError.from(request, 404, "Project not found");
        }

        // 🧹 Delete ImageKit file FIRST (must succeed before DB deletion)
        if (project.coverImage && project.coverImageFileId) {
            try {
                const imagekit = getImageKitClient();
                
                console.log(`🗑️ Attempting to delete ImageKit file: ${project.coverImageFileId}`);
                
                let deleted = false;
                
                // Try with files.delete (v7+ API)
                if (imagekit.files && typeof imagekit.files.delete === 'function') {
                    await imagekit.files.delete(project.coverImageFileId);
                    console.log(`✅ Successfully deleted using files.delete`);
                    deleted = true;
                } 
                // Fallback to deleteFile (older API)
                else if (typeof imagekit.deleteFile === 'function') {
                    await imagekit.deleteFile(project.coverImageFileId);
                    console.log(`✅ Successfully deleted using deleteFile`);
                    deleted = true;
                }
                
                if (!deleted) {
                    throw new Error('No ImageKit delete method available');
                }
                
            } catch (imageKitError) {
                console.error("❌ Failed to delete ImageKit file:", imageKitError.message);
                // ⚠️ CRITICAL: Don't delete from DB if ImageKit deletion failed
                throw ApiError.from(
                    request,
                    500,
                    `Failed to delete project image from storage: ${imageKitError.message}. Project not deleted to maintain data consistency.`
                );
            }
        } else if (project.coverImage) {
            // Warn if no fileId stored but has image URL
            console.warn(`⚠️ Project has coverImage but no fileId stored. Image may not be deleted from ImageKit.`);
            console.warn(`   Consider manually deleting: ${project.coverImage}`);
        }

        // ✅ Only delete from database AFTER ImageKit deletion succeeds
        await project.deleteOne();
        console.log(`✅ Project deleted from database`);

        return NextResponse.json({
            success: true,
            message: "Project deleted successfully",
        });
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(error.toJSON(), {
                status: error.statusCode,
            });
        }

        return NextResponse.json(
            {
                success: false,
                error: error.message || "Delete failed",
            },
            { status: 500 }
        );
    }
}

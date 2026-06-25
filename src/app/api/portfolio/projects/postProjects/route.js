import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config.js";
import { JwtTokenData } from "@/utils/tokendata.js";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import { ApiError } from "@/utils/apiError";
import ProjectSchema from "@/models/portfolio/project.model";

import {
    parseImageUploadFormData,
    uploadImage,
    mapImageKitError,
} from "@/utils/imagekit/upload";

import { getImageKitUsername } from "@/utils/imagekit/user";

export async function POST(request) {
    try {
        await connectionDb();
        await EnsureAdmin(request);

        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            throw ApiError.from(request, 401, "Unauthorized");
        }

        const username = await getImageKitUsername(userId);
        const userFolderKey = username || userId;

        const contentType = request.headers.get("content-type") || "";

        let title,
            description,
            liveUrl,
            category,
            technologies,
            githubUrl,
            coverImage,
            coverImageFileId;

        let uploadResult;

        if (contentType.includes("multipart/form-data")) {
            const formData = await request.formData();
            
            // Debug: Log what we received
            console.log('Backend received FormData:', {
                hasFile: !!formData.get('file'),
                hasCoverImage: !!formData.get('coverImage'),
                fileType: formData.get('file')?.type || 'none',
                coverImageType: formData.get('coverImage')?.type || 'none',
            });

            title = formData.get("title")?.toString().trim();
            description = formData.get("description")?.toString().trim();
            liveUrl = formData.get("liveUrl");
            category = formData.get("category");
            
            // Parse technologies - it comes as stringified JSON from frontend
            const techString = formData.get("technologies");
            if (techString) {
                try {
                    technologies = JSON.parse(techString);
                    console.log('Parsed technologies:', technologies);
                } catch (e) {
                    console.error('Failed to parse technologies:', e);
                    technologies = [techString]; // Fallback: wrap in array
                }
            }
            
            githubUrl = formData.get("githubUrl");

            // 🔁 IMPORTANT FIX
            const fileField = formData.get("file");
            const coverImageField = formData.get("coverImage");

            if (
                (!fileField || typeof fileField === "string") &&
                coverImageField &&
                typeof coverImageField !== "string"
            ) {
                formData.set("file", coverImageField);
            }

            // Allow existing URL
            coverImage =
                typeof coverImageField === "string"
                    ? coverImageField.trim()
                    : undefined;

            const file = formData.get("file");

            if (file && typeof file !== "string") {
                const uploadPayload = parseImageUploadFormData(formData);
                uploadResult = await uploadImage({
                    ...uploadPayload,
                    request,
                    username: userFolderKey,
                });
                coverImage = uploadResult?.url;
                coverImageFileId = uploadResult?.fileId; // Store the fileId from ImageKit
                
                console.log('Upload result:', {
                    url: coverImage,
                    fileId: coverImageFileId
                });
            }
        }


        // 🟢 JSON (URL only)
        else {
            const reqBody = await request.json();
            ({
                title,
                description,
                liveUrl,
                category,
                technologies,
                githubUrl,
                coverImage,
            } = reqBody ?? {});
        }

        // 🔴 Required fields
        const missing = [];
        if (!title) missing.push("title");
        if (!description) missing.push("description");
        if (!coverImage) missing.push("coverImage");

        if (missing.length) {
            return NextResponse.json(
                { success: false, error: "Missing fields", missing },
                { status: 400 }
            );
        }
        
        // 🔧 Normalize technologies to ensure it's an array
        if (technologies && !Array.isArray(technologies)) {
            console.log('Technologies is not an array, normalizing:', technologies);
            try {
                // If it's a string, try to parse it
                if (typeof technologies === 'string') {
                    technologies = JSON.parse(technologies);
                } else {
                    technologies = [technologies];
                }
            } catch (e) {
                console.error('Failed to normalize technologies:', e);
                technologies = [];
            }
        }

        const project = new ProjectSchema({
            userid: userId,
            title,
            description,
            liveUrl,
            category,
            technologies,
            githubUrl,
            coverImage, // ✅ ALWAYS a URL
            coverImageFileId, // ✅ Store ImageKit fileId for easy deletion
        });

        const savedProject = await project.save();

        return NextResponse.json(
            { success: true, data: savedProject },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(error.toJSON(), {
                status: error.statusCode,
            });
        }

        const mappedError = mapImageKitError(
            error,
            request,
            "Failed to create project"
        );

        return NextResponse.json(mappedError.toJSON(), {
            status: mappedError.statusCode || 500,
        });
    }
}

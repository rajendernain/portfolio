import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata.js";
import { checkAdminPrivilege } from "@/utils/isAdmin.js";
import HeroSchema from "@/models/portfolio/hero.model.js";
import {ApiError} from "@/utils/apiError";
import {
    mapImageKitError,
    parseImageUploadFormData,
    uploadImageAndSave,
} from "@/utils/imagekit/upload";
import { getImageKitUsername } from "@/utils/imagekit/user";

const ALLOWED_PLATFORMS = ["github", "youtube", "medium", "leetcode", "linkedin", "gitlab", "huggingface" ];

const normalizeFlipText = (value) => {
    if (Array.isArray(value)) {
        return value.map((item) => String(item).trim()).filter(Boolean);
    }
    if (typeof value === "string") {
        const trimmed = value.trim();
        if (!trimmed) return [];
        if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
            try {
                const parsed = JSON.parse(trimmed);
                if (Array.isArray(parsed)) {
                    return parsed.map((item) => String(item).trim()).filter(Boolean);
                }
            } catch (error) {
                // fall through to delimiter parsing
            }
        }
        return trimmed
            .split(/[\n,]+/)
            .map((item) => item.trim())
            .filter(Boolean);
    }
    return [];
};

const parseSocialLinks = (value) => {
    if (Array.isArray(value)) {
        return value;
    }
    if (typeof value === "string") {
        const trimmed = value.trim();
        if (!trimmed) return [];
        try {
            const parsed = JSON.parse(trimmed);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            return [];
        }
    }
    return [];
};

export async function PATCH(request) {
    try {
        await connectionDb();

        const { searchParams } = new URL(request.url);
        const heroId = searchParams.get("heroId");

        // token exists?
        const token = request.cookies.get("token")?.value;
        if (!token) {
            return NextResponse.json(
                { success: false, error: "Invalid token or Unauthorized User" },
                { status: 401 }
            );
        }

        // decode token
        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }
        const username = await getImageKitUsername(userId);
        const userFolderKey = username || userId;

        // NOTE: only keep this if *only admins* should create hero profiles
        const adminCheck = await checkAdminPrivilege(request);
        if (!adminCheck.isAdmin) {
            const status = adminCheck.status || 403;
            const error = adminCheck.error || "Access Denied: Admins Only";
            return NextResponse.json({ success: false, error }, { status });
        }

        if (!heroId) {
            return NextResponse.json(
                { success: false, error: "heroId query parameter is required" },
                { status: 400 }
            );
        }

        const contentType = request.headers.get("content-type") || "";
        let updates = {};

        if (contentType.includes("multipart/form-data")) {
            const formData = await request.formData();

            const fullName = formData.get("fullName")?.toString().trim();
            const email = formData.get("email")?.toString().trim();
            const location = formData.get("location")?.toString().trim();
            const bio = formData.get("bio")?.toString().trim();
            const imageUrlField = formData.get("imageUrl");
            const imageUrl = typeof imageUrlField === "string" ? imageUrlField.trim() : undefined;

            if (fullName) updates.fullName = fullName;
            if (email) updates.email = email;
            if (location) updates.location = location;
            if (bio) updates.bio = bio;
            if (imageUrl) updates.imageUrl = imageUrl;

            const flipTextRaw = formData.get("flipText");
            if (flipTextRaw !== null) {
                const flipTextArray = normalizeFlipText(flipTextRaw);
                if (!flipTextArray.length) {
                    return NextResponse.json(
                        { success: false, error: "flipText must be a non-empty array" },
                        { status: 400 }
                    );
                }
                updates.flipText = flipTextArray;
            }

            const socialLinksRaw = formData.get("socialLinks");
            if (socialLinksRaw !== null) {
                const socialLinksArray = parseSocialLinks(socialLinksRaw);
                if (socialLinksArray.length > 0) {
                    for (const item of socialLinksArray) {
                        if (!item || !item.platform || !item.url) {
                            return NextResponse.json(
                                { success: false, error: "Each socialLink must have platform and url" },
                                { status: 400 }
                            );
                        }
                        if (!ALLOWED_PLATFORMS.includes(item.platform)) {
                            return NextResponse.json(
                                { success: false, error: `Invalid platform: ${item.platform}` },
                                { status: 400 }
                            );
                        }
                    }
                }
                updates.socialLinks = socialLinksArray;
            }

            const fileField = formData.get("file");
            if ((!fileField || typeof fileField === "string") && imageUrlField && typeof imageUrlField !== "string") {
                formData.set("file", imageUrlField);
            }

            const file = formData.get("file");
            if (file && typeof file !== "string") {
                const uploadPayload = parseImageUploadFormData(formData);
                const { savedDoc } = await uploadImageAndSave({
                    ...uploadPayload,
                    model: HeroSchema,
                    query: { heroId },
                    imageField: "imageUrl",
                    extraUpdate: updates,
                    request,
                    username: userFolderKey,
                });

                return NextResponse.json(
                    { success: true, message: "Hero updated", data: savedDoc },
                    { status: 200 }
                );
            }
        } else {
            updates = await request.json();
        }

        // Prevent updating critical fields
        delete updates.userid;
        delete updates.heroId;
        delete updates._id;

        // Validate flipText array if present
        if (updates.flipText) {
            const flipTextArray = normalizeFlipText(updates.flipText);
            if (!flipTextArray.length) {
                return NextResponse.json(
                    { success: false, error: "flipText must be a non-empty array" },
                    { status: 400 }
                );
            }
            updates.flipText = flipTextArray;
        }

        // Validate socialLinks if provided
        if (updates.socialLinks) {
            const socialLinksArray = parseSocialLinks(updates.socialLinks);
            if (socialLinksArray.length > 0) {
                for (const item of socialLinksArray) {
                    if (!item || !item.platform || !item.url) {
                        return NextResponse.json(
                            { success: false, error: "Each socialLink must have platform and url" },
                            { status: 400 }
                        );
                    }
                    if (!ALLOWED_PLATFORMS.includes(item.platform)) {
                        return NextResponse.json(
                            { success: false, error: `Invalid platform: ${item.platform}` },
                            { status: 400 }
                        );
                    }
                }
            }
            updates.socialLinks = socialLinksArray;
        }

        // Update hero
        const updatedHero = await HeroSchema.findOneAndUpdate(
            { heroId },
            { $set: updates },
            { new: true, runValidators: true } // return updated + validate schema
        ).lean();

        if (!updatedHero) {
            return NextResponse.json(
                { success: false, error: "Hero not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { success: true, message: "Hero updated", data: updatedHero },
            { status: 200 }
        );
    } catch(error){
        if (error instanceof ApiError){
            return NextResponse.json(error.toJSON(),{status:error.statusCode || 401})
        }
        const mappedError = mapImageKitError(error, request, "Failed to update hero data");
        return NextResponse.json(mappedError.toJSON(), { status: mappedError.statusCode || 500 });
    }
}

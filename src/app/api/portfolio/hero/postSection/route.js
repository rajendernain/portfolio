import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config.js";
import { JwtTokenData } from "@/utils/tokendata.js";
import HeroSchema from "@/models/portfolio/hero.model.js";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import {ApiError} from "@/utils/apiError"; // renamed for clarity
import logger from "@/logger/logger.config";
import {
    mapImageKitError,
    parseImageUploadFormData,
    uploadImage,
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

export async function POST(request) {
    try {
        await connectionDb();
        await EnsureAdmin(request);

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

        const contentType = request.headers.get("content-type") || "";
        let fullName;
        let email;
        let location;
        let flipText;
        let bio;
        let socialLinks;
        let imageUrl;
        let uploadResult;

        if (contentType.includes("multipart/form-data")) {
            const formData = await request.formData();
            fullName = formData.get("fullName")?.toString().trim();
            email = formData.get("email")?.toString().trim();
            location = formData.get("location")?.toString().trim();
            bio = formData.get("bio")?.toString().trim();
            flipText = formData.get("flipText");
            socialLinks = formData.get("socialLinks");
            const imageUrlField = formData.get("imageUrl");
            imageUrl = typeof imageUrlField === "string" ? imageUrlField.trim() : undefined;

            const fileField = formData.get("file");
            if ((!fileField || typeof fileField === "string") && imageUrlField && typeof imageUrlField !== "string") {
                formData.set("file", imageUrlField);
            }

            const file = formData.get("file");
            if (file && typeof file !== "string") {
                const uploadPayload = parseImageUploadFormData(formData);
                uploadResult = await uploadImage({
                    ...uploadPayload,
                    request,
                    username: userFolderKey,
                });
                imageUrl = uploadResult?.url;
            }
        } else {
            const reqBody = await request.json();
            ({
                fullName,
                email,
                location,
                flipText,
                bio,
                socialLinks,
                imageUrl,
            } = reqBody ?? {});
        }

        // Basic required fields validation
        const missingFields = [];
        if (!fullName) missingFields.push("fullName");
        if (!email) missingFields.push("email");
        if (!location) missingFields.push("location");
        if (!bio) missingFields.push("bio");
        if (!imageUrl) missingFields.push("imageUrl");

        if (missingFields.length > 0) {
            logger.warn(`Hero post missing required fields: ${missingFields.join(", ")}`);
            return NextResponse.json(
                { success: false, error: "Missing required fields", missing: missingFields },
                { status: 400 }
            );
        }

        const flipTextArray = normalizeFlipText(flipText);

        if (!flipTextArray.length) {
            logger.warn("Hero post invalid flipText payload");
            return NextResponse.json(
                { success: false, error: "flipText must be a non-empty array" },
                { status: 400 }
            );
        }

        const socialLinksArray = parseSocialLinks(socialLinks);
        for (const item of socialLinksArray) {
            if (!item || !item.platform || !item.url) {
                logger.warn("Hero post invalid socialLinks entry");
                return NextResponse.json(
                    { success: false, error: "Each socialLink must have platform and url" },
                    { status: 400 }
                );
            }
            if (!ALLOWED_PLATFORMS.includes(item.platform)) {
                logger.warn(`Hero post invalid socialLinks platform: ${item.platform}`);
                return NextResponse.json(
                    { success: false, error: `Invalid platform: ${item.platform}` },
                    { status: 400 }
                );
            }
        }

        // Create new hero
        const heroProfile = new HeroSchema({
            userid: userId,
            fullName,
            email,
            location,
            flipText: flipTextArray,
            socialLinks: socialLinksArray,
            imageUrl,
            bio,
        });

        const heroData = await heroProfile.save();

        return NextResponse.json(
            {
                success: true,
                message: "Hero profile created",
                data: heroData,
            },
            { status: 201 }
        );
    } catch(error){
        if (error instanceof ApiError){
            return NextResponse.json(error.toJSON(),{status:error.statusCode || 401})
        }
        const mappedError = mapImageKitError(error, request, "Failed to save hero data");
        return NextResponse.json(mappedError.toJSON(), { status: mappedError.statusCode || 500 });
    }
}

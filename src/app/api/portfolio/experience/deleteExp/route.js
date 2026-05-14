import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import { JwtTokenData } from "@/utils/tokendata";
import ExperienceSchema from "@/models/portfolio/experience.model";
import { ApiError } from "@/utils/apiError";

export async function DELETE(request) {
    try {
        await connectionDb();
        await EnsureAdmin(request);

        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }

        const reqBody = await request.json();
        const { experienceId, categoryId } = reqBody || {};

        const cleanedExperienceId =
            typeof experienceId === "string" ? experienceId.trim() : experienceId;
        const cleanedCategoryId =
            typeof categoryId === "string" ? categoryId.trim() : categoryId;

        if (!cleanedExperienceId || !cleanedCategoryId) {
            const fallbackError = ApiError.from(
                request,
                400,
                "experienceId and categoryId are required",
                ["experienceId", "categoryId"]
            );
            return NextResponse.json(fallbackError.toJSON(), { status: 400 });
        }

        const query = {
            userid: userId,
            experienceId: cleanedExperienceId,
            categoryId: cleanedCategoryId,
        };

        const deletedExp = await ExperienceSchema.findOneAndDelete(query);

        if (!deletedExp) {
            return NextResponse.json(
                { success: false, error: "Experience data not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { success: true, message: "Experience deleted", data: deletedExp },
            { status: 200 }
        );
    } catch (err) {
        if (err instanceof ApiError) {
            return NextResponse.json(err.toJSON(), { status: err.statusCode || 500 });
        }
        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        return NextResponse.json(fallback.toJSON(), { status: 500 });
    }
}

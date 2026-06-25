import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import AchievementSchema from "@/models/portfolio/achievement.model";
import { ApiError } from "@/utils/apiError";

export async function POST(request) {
    try {
        await connectionDb();
        await EnsureAdmin(request);
        const { id: userId } = JwtTokenData(request);

        // Expect array, trust user
        const reqBody = await request.json();

        // attach userid to all items
        const payload = reqBody.map((item) => ({
            ...item,
            userid: userId,
        }));

        const saved = await AchievementSchema.insertMany(payload);

        return NextResponse.json({
            success: true,
            message: "data saved",
            data: saved
        }, { status: 200 });

    } catch (err) {
        if (err instanceof ApiError) {
            return NextResponse.json(err.toJSON(), {
                status: err.statusCode || 500
            });
        }

        const fallback = ApiError.from(
            request,
            500,
            err?.message || "Internal server error"
        );
        return NextResponse.json(fallback.toJSON(), { status: 500 });
    }
}

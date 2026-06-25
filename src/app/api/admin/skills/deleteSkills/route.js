import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata.js";
import {ApiError} from "@/utils/apiError";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import SkillSchema from "@/models/portfolio/skills.model";

export async function DELETE(request) {
    try {
        await connectionDb();

        // decode token
        let userId;
        try {
            const decoded = JwtTokenData(request);
            userId = decoded.id;
        } catch (error) {
            throw ApiError.from(request, 401, "Invalid or missing token", [error.message]);
        }

        if (!userId) {
            throw ApiError.from(
                request,
                404,
                "User ID not found in token",
                [ "User token missing or invalid" ]
            );
        }

        await EnsureAdmin(request);

        const reqBody = await request.json();
        const { technologies } = reqBody; // 👈 use unique field

        if (!technologies) {
            return NextResponse.json({
                success: false,
                message: "technologies field is required for deletion",
            }, { status: 400 });
        }

        // 🔥 delete specific skill document
        const deletedDoc = await SkillSchema.findOneAndDelete({
            userid: userId,
            technologies: technologies
        });

        if (!deletedDoc) {
            return NextResponse.json({
                success: false,
                message: "Skill not found",
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Skill deleted successfully",
            data: deletedDoc,
        });

    } catch (error) {
        if (error instanceof ApiError) {
            const response = NextResponse.json(error.toJSON(), {
                status: error.statusCode || 401,
            });
            if (error.clearCookie) {
                response.cookies.set("token", "", { expires: new Date(0) });
            }
            return response;
        }

        return NextResponse.json(
            { message: error.message },
            { status: 500 }
        );
    }
}
import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata.js";
import SkillSchema from "@/models/portfolio/skills.model";
import {ApiError} from "@/utils/apiError";
import EnsureAdmin from "@/utils/admin/ensureAdmin";

export async function POST(request) {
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
        const body = await request.json();

        const { technologies, category, proficiency, icon } = body;

        // Validation
        if (!technologies || !category || proficiency === undefined) {
            return NextResponse.json({
                success: false,
                message: "technologies, category and proficiency are required",
            }, { status: 400 });
        }

        // 🔍 find existing skill for this user
        const exists = await SkillSchema.findOne({
            userid: userId,
            technologies: technologies
        });

        if (exists) {
            return NextResponse.json({
                success: false,
                message: "Skill already exists",
            }, { status: 400 });
        }

        // ✅ create new skill
        const newSkill = new SkillSchema({
            userid: userId,
            technologies,
            category,
            proficiency,
            icon
        });

        const saved = await newSkill.save();

        return NextResponse.json(
            {
                success: true,
                message: "Skill added successfully",
                data: saved,
            },
            { status: 201 }
        );
    } catch (err) {
        if (err instanceof ApiError) {
            const response = NextResponse.json(err.toJSON(), { status: err.statusCode || 500 });
            if (err.clearCookie) {
                response.cookies.set("token", "", { expires: new Date(0) });
            }
            return response;
        }
        return NextResponse.json(
            { error: err.message },
            { status: 500 }
        );
    }
}
import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata.js";
import SkillSchema from "@/models/portfolio/skills.model";
import logger from "@/logger/logger.config";

export async function GET(request) {
    try {
        await connectionDb();

        // decode token
        let userId;
        try {
            const decoded = JwtTokenData(request);
            userId = decoded.id;
        } catch (error) {
            return NextResponse.json(
                { success: false, error: "Invalid or missing token" },
                { status: 401 }
            );
        }

        if (!userId) {
            logger.error("Invalid token or Unauthorized User")
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }
        const { searchParams } = new URL(request.url);

        const page = parseInt(searchParams.get("page")) || 1;
        const limit = parseInt(searchParams.get("limit")) || 5;

        const skip = (page - 1) * limit;

        const skills = await SkillSchema.find({ userid: userId })
            .skip(skip)
            .limit(limit);

        const totalSkills = await SkillSchema.countDocuments({ userid: userId });
        const hasNextBtn = totalSkills > 10;

        return NextResponse.json({
            success: true,
            data: skills,
            meta: {
                nextbtn: hasNextBtn
            },
            pagination: {
                total: totalSkills,
                page,
                limit,
                totalPages: Math.ceil(totalSkills / limit),
            },
        });

    } catch (err) {
        return NextResponse.json(
            { error: err.message },
            { status: 500 }
        );
    }
}

// use like this /api/skills?page=1&limit=5
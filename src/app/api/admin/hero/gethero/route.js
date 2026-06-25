import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config.js";
import HeroSchema from "@/models/portfolio/hero.model.js";
import {ApiError} from "@/utils/apiError";
import {JwtTokenData} from "@/utils/tokendata";
import logger from "@/logger/logger.config"; // renamed for clarity

export async function GET(request) {
    try {
        await connectionDb();

        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            logger.error("Invalid token or Unauthorized User")
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }
        const heroId = process.env.NEXT_PUBLIC_HERO_ID

        // Find by heroId and return only public fields
        const heroData = await HeroSchema.findOne(
            { $and:[{userid: userId}, {heroId: heroId}] },
            {
                _id: 0, // hide MongoDB _id if you prefer
                userid:0,

            }
        ).lean();

        if (!heroData) {
            return NextResponse.json(
                { success: false, error: "Hero profile not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: heroData }, { status: 200 });
    } catch(error){
        if (error instanceof ApiError){
            return NextResponse.json(error.toJSON(),{status:error.statusCode || 401})
        }
        logger.error("Internal server error",error)
        const fallbackError = ApiError.from(request,501,error.message || "internal server error")
        return NextResponse.json( fallbackError.toJSON(),{status:501});
    }
}

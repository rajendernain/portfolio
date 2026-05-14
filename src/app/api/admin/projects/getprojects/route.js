import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import EducationSchema from "@/models/portfolio/education.model";
import {ApiError} from "@/utils/apiError";
import {JwtTokenData} from "@/utils/tokendata";
import logger from "@/logger/logger.config";
import ProjectSchema from "@/models/portfolio/project.model";

export async function GET(request) {
    try {
        await connectionDb()
        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            logger.error("Invalid token or Unauthorized User")
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }
        const fetchedData = await ProjectSchema.find({userid:userId});
        return NextResponse.json({success:true, data:fetchedData}, {status:200});
    }catch (err) {
        if (err instanceof ApiError) {
            return NextResponse.json(err.toJSON(), {status: err.statusCode || 500});
        }
        logger.error("Internal server error",err)

        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        return NextResponse.json(fallback.toJSON(), {status: 500});
    }
}
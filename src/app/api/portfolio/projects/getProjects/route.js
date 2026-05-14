// TODO: complete getProjects api
import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import {ApiError} from "@/utils/apiError";
import logger from "@/logger/logger.config";
import ProjectSchema from "@/models/portfolio/project.model";

export async function GET(request) {
    try {
        await connectionDb()
        const {searchParams}=new URL(request.url);
        const userid=searchParams.get("userid");

        // Require userid parameter
        if (!userid) {
            throw ApiError.from(request, 400, "userid parameter is required", ["missing_userid"]);
        }
        const fetchedData = await ProjectSchema.find({userid:userid});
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
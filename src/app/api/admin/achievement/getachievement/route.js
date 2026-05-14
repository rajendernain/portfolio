import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import AchievementSchema from "@/models/portfolio/achievement.model";
import {ApiError} from "@/utils/apiError";
import {JwtTokenData} from "@/utils/tokendata";

export async function GET(request){
    try {
        await connectionDb()
        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            return NextResponse.json(
                { success: false, error: "userid not found" },
                { status: 401 }
            );
        }
        const fetchedData = await AchievementSchema.find({userid:userId});
        return NextResponse.json({success:true, message:"data fetched", data:fetchedData}, {status:200})
    }catch (err) {
        if (err instanceof ApiError) {
            return NextResponse.json(err.toJSON(), {status: err.statusCode || 500});
        }

        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        return NextResponse.json(fallback.toJSON(), {status: 500});
    }
}
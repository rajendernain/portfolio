import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import AboutSchema from "@/models/portfolio/about.model";
import {JwtTokenData} from "@/utils/tokendata";
import {ApiError} from "@/utils/apiError";

export async function GET(request) {
    try {
        await connectionDb();
        const {id: userId} = JwtTokenData(request);
        if (!userId) {
            return NextResponse.json(
                {success: false, error: "userid not found"},
                {status: 401}
            );
        }
        const aboutId = process.env.NEXT_PUBLIC_ABOUT_ID;

        const aboutData = await AboutSchema.findOne(
            {
                $and: [
                    {userid: userId},
                    {aboutId: aboutId}
                    ]
            },
            {_id: 0, userid: 0}
        ).lean();

        if (!aboutData || aboutData.length === 0) {
            return NextResponse.json(
                {success: false, error: "about section data not available."},
                {status: 404}
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "about section data",
                data: aboutData,
            },
            {status: 200}
        );
    } catch (error) {
        if (error instanceof ApiError) {
            return NextResponse.json(error.toJSON(), {status: error.statusCode || 401})
        }
        const fallbackError = ApiError.from(request, 501, error.message || "internal server error")
        return NextResponse.json(fallbackError.toJSON(), {status: 501});
    }
}

import { connectionDb } from "@/db/config";
import { NextResponse } from "next/server";
import ContactSchema from "@/models/portfolio/contact.model";
import {ApiError} from "@/utils/apiError";
import logger from "@/logger/logger.config";
import {JwtTokenData} from "@/utils/tokendata";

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
        const heroId = process.env.NEXT_PUBLIC_HERO_ID;

        const contacts = await ContactSchema.find({$and:[{userid: userId},{heroId:heroId}]}, { _id: 0, userid: 0})
            .select("-__v")
            .lean();

        if (!contacts || contacts.length === 0) {
            logger.error("No contacts found",{heroId})
            const fallbackError = ApiError.from(request,404, "No contacts found",[`data not found associated with heroId not found: ${heroId}`])
            return NextResponse.json(fallbackError.toJSON(),{status:404})
        }

        return NextResponse.json(
            {
                success: true,
                message: "Contacts fetched successfully.",
                data: contacts,
            },
            { status: 200 }
        );
    }catch (err) {
        if (err instanceof ApiError) {
            return NextResponse.json(err.toJSON(), {status: err.statusCode || 500});
        }
        logger.error("Internal server error",err)
        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        return NextResponse.json(fallback.toJSON(), {status: 500});
    }
}

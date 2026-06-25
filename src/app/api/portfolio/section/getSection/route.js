import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import {JwtTokenData} from "@/utils/tokendata";
import {ApiError} from "@/utils/apiError";
import SectionsSchema from "@/models/portfolio/sections.model";
import ExperienceSchema from "@/models/portfolio/experience.model";
import EnsureAdmin from "@/utils/admin/ensureAdmin";
import logger from "@/logger/logger.config";

// export async function GET(request){
//     try {

//         await connectionDb()
//         await EnsureAdmin(request)
//         const {id:userId}=JwtTokenData(request)
//         if (!userId){
//             const fallback=ApiError.from(request,404,"unauthorized user", "unauthorized user have no access for this route");
//             logger.error("unauthorized user have no access for this route")
//             return NextResponse.json(fallback.toJSON(),{status:404})
//         }
//         const fetchedSection = await SectionsSchema.find()
//         return NextResponse.json({status:200, data:fetchedSection})

//     }catch (err) {
//         if (err instanceof ApiError) {
//             return NextResponse.json(err.toJSON(), {status: err.statusCode || 500});
//         }
//         const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
//         logger.error(fallback)
//         return NextResponse.json(fallback.toJSON(), {status: 500});
//     }
// }

// ... existing imports ...

export async function GET(request){
    try {
        await connectionDb()
        await EnsureAdmin(request)
        const {id:userId}=JwtTokenData(request)
        if (!userId){
            const fallback=ApiError.from(request,404,"unauthorized user", "unauthorized user have no access for this route");
            logger.error("unauthorized user have no access for this route")
            return NextResponse.json(fallback.toJSON(),{status:404})
        }
        const fetchedSection = await SectionsSchema.findOne({ userid: userId }).lean();
        if (!fetchedSection) {
            return NextResponse.json({ status: 200, data: [] });
        }

        const experiences = await ExperienceSchema.find(
            { userid: userId },
            { _id: 0, experienceId: 1, company: 1, position: 1 }
        ).lean();

        const normalizedExperience = experiences.map((item) => ({
            id: item.experienceId,
            company: item.company,
            position: item.position,
        }));

        const existingExperience = fetchedSection.experience || [];
        const existingById = new Map(
            existingExperience.map((item) => [item.id, item])
        );
        const needsSync =
            existingExperience.length !== normalizedExperience.length ||
            normalizedExperience.some((item) => {
                const existing = existingById.get(item.id);
                return !existing || existing.company !== item.company || existing.position !== item.position;
            });

        if (needsSync) {
            await SectionsSchema.updateOne(
                { userid: userId },
                { $set: { experience: normalizedExperience } }
            );
        }

        const responseSection = {
            ...fetchedSection,
            experience: normalizedExperience,
        };

        return NextResponse.json({status:200, data:[responseSection]})

    }catch (err) {
        if (err instanceof ApiError) {
            const response = NextResponse.json(err.toJSON(), {status: err.statusCode || 500});
            
            // Clear cookie if token expired or invalid
            if (err.statusCode === 401 || err.clearCookie) {
                response.cookies.set("token", "", {
                    httpOnly: true,
                    secure: process.env.NODE_ENV !== "development",
                    sameSite: "strict",
                    expires: new Date(0), // Expire immediately
                    path: "/"
                });
                logger.info("Cleared expired token cookie");
            }
            
            return response;
        }
        const fallback = ApiError.from(request, 500, err?.message || "Internal server error");
        logger.error(fallback)
        return NextResponse.json(fallback.toJSON(), {status: 500});
    }
}

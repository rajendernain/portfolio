import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config";
import AboutSchema from "@/models/portfolio/about.model";

/**
 * @swagger
 * /api/portfolio/about/getAbout:
 *   get:
 *     summary: Get about section data
 *     description: Retrieve about section information for a specific user
 *     tags: [Portfolio - About]
 *     parameters:
 *       - in: query
 *         name: userid
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID to fetch about section for
 *     responses:
 *       200:
 *         description: About section data retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: about section data
 *                 data:
 *                   $ref: '#/components/schemas/About'
 *       404:
 *         description: About section data not available
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: about section data not available.
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 *       501:
 *         description: Internal server error
 */

export async function GET(request) {
    try {
        await connectionDb();
        const {searchParams}= new URL(request.url);
        const userid=searchParams.get("userid");

        const aboutId = process.env.NEXT_PUBLIC_ABOUT_ID;

        const aboutData = await AboutSchema.findOne(
            {$and:[{userid:userid},{aboutId:aboutId}]},
            { _id: 0, userid: 0 }
        ).lean();

        if (!aboutData || aboutData.length === 0) {
            return NextResponse.json(
                { success: false, error: "about section data not available." },
                { status: 404 }
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "about section data",
                data: aboutData,
            },
            { status: 200 }
        );
    } catch(error){
        if (error instanceof ApiError){
            return NextResponse.json(error.toJSON(),{status:error.statusCode || 401})
        }
        const fallbackError = ApiError.from(request,501,error.message || "internal server error")
        return NextResponse.json( fallbackError.toJSON(),{status:501});
    }
}

import {NextResponse} from "next/server";
import {connectionDb} from "@/db/config";
import { JwtTokenData } from "@/utils/tokendata.js";
import AboutSchema from "@/models/portfolio/about.model";
import {ApiError} from "@/utils/apiError";
import EnsureAdmin from "@/utils/admin/ensureAdmin";


export async function POST(request){
    try {
        await connectionDb()
        // decode token
        const { id: userId } = JwtTokenData(request);
        if (!userId) {
            const message = `user not found with id "${userId}"`;
            throw ApiError.from(
                request,
                404,
                message,
                [ "User token missing or invalid" ]
            );
        }

        await EnsureAdmin(request);

        const reqBody = await request.json();
        const {title, introduction, myApproach, whatIDo, additionalInfo} = reqBody;
        
        // Validation
        if (!title || !introduction || !myApproach || !whatIDo) {
            return NextResponse.json({ 
                success: false, 
                error: "Title, introduction, myApproach, and whatIDo are required fields" 
            }, { status: 400 });
        }

        const aboutData = new AboutSchema({
            userid:userId,
            title,
            introduction,
            myApproach,
            whatIDo,
            additionalInfo: additionalInfo || "",
            // For backward compatibility, also store in description array
            description: [introduction, myApproach, whatIDo, additionalInfo].filter(Boolean)
        })
        
        const savedData = await aboutData.save()
        return NextResponse.json({
            success:true,
            message:"About data saved successfully",
            data: savedData
        }, {status:200});
    }
    catch(error){
        if (error instanceof ApiError){
            return NextResponse.json(error.toJSON(),{status:error.statusCode || 401})
        }
        const fallbackError = ApiError.from(request,501,error.message || "internal server error")
        return NextResponse.json( fallbackError.toJSON(),{status:501});
    }
}
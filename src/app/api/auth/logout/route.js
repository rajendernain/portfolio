import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config.js";

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: User logout
 *     description: Clear authentication token and logout user
 *     tags: [Authentication]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Successfully logged out
 *         headers:
 *           Set-Cookie:
 *             schema:
 *               type: string
 *               example: token=; HttpOnly; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: logout successfully!
 *                 success:
 *                   type: boolean
 *                   example: true
 *       500:
 *         description: Logout failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

export async function POST() {
	try {
		await connectionDb();
		
		const response = NextResponse.json({
			message: "logout successfully!",
			success: true,
		});
		response.cookies.set("token", "", {
			httpOnly: true,
			expires: new Date(0),
			sameSite: "strict",
		});
		return response;
	} catch (error) {
		return NextResponse.json({ error: "Logout failed" }, { status: 500 });
	}

}


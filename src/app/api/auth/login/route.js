import { NextResponse } from "next/server";
import { connectionDb } from "@/db/config.js";
import UserSchema from "@/models/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

// Add validation schema at the top
const loginSchema = z
	.object({
		username: z.string().min(1).max(50).optional(),
		email: z.string().email().max(100).optional(),
		password: z.string().min(1).max(100),
	})
	.refine((data) => data.username || data.email, {
		message: "Either username or email is required",
	});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Admin user login
 *     description: Authenticate admin user with email/username and password. Only users with isAdmin=true can log in. Returns JWT token in HTTP-only cookie.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *           examples:
 *             emailLogin:
 *               summary: Login with email
 *               value:
 *                 email: admin@example.com
 *                 password: mySecurePassword123
 *             usernameLogin:
 *               summary: Login with username
 *               value:
 *                 username: adminuser
 *                 password: mySecurePassword123
 *     responses:
 *       200:
 *         description: Successfully logged in
 *         headers:
 *           Set-Cookie:
 *             schema:
 *               type: string
 *               example: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...; HttpOnly; Secure; SameSite=Strict
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Logged In Successfully
 *                 success:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Invalid credentials or user does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: user does not exist
 *       403:
 *         description: Access denied - not an admin, email not verified, or 2FA not enabled
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Access Denied: Only administrators can log in to this system.
 *                 error:
 *                   type: string
 *                   example: ADMIN_ONLY_LOGIN
 *                 isVerified:
 *                   type: boolean
 *                   example: false
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */


export async function POST(request) {
	try {
		await connectionDb();

		const reqBody = await request.json();
		// Validate input
		let { username, email, password } = loginSchema.parse(reqBody);

		const existingUser = await UserSchema.findOne({
			$or: [{ email }, { username }],
		});
		// check existing user
		if (!existingUser) {
			return NextResponse.json(
				{
					message: "user does not exist",
				},
				{ status: 400 }
			);
		}

		// Check if user is admin - ONLY ADMINS CAN LOGIN
		if (!existingUser.isAdmin) {
			return NextResponse.json(
				{
					message: "Access Denied: Only administrators can log in to this system.",
					error: "ADMIN_ONLY_LOGIN",
				},
				{ status: 403 }
			);
		}

		// check verified user
		if (!existingUser.isverified) {
			return NextResponse.json(
				{
					message: "Please verify your email before logging in",
					isVerified: false,
				},
				{ status: 403 }
			);
		}
        if (!existingUser.twoFactorEnabled){
            return NextResponse.json(
                {
                    message: "Only MFA user allowed, Please verify your email and activate mfs before logging in.",
                    isVerified: false,
                },
                { status: 403 }
            );
        }

		const validPassword = await bcrypt.compare(password, existingUser.password);
		if (!validPassword) {
			return NextResponse.json(
				{
					message: "wrong password!",
				},
				{ status: 400 }
			);
		}

		const tokenData = {
			id: existingUser._id,
			isAdmin: existingUser.isAdmin,
            // isMfaValid: existingUser.twoFactorEnabled,
		};
		const token = jwt.sign(tokenData, process.env.TOKEN_SECRET, {
			expiresIn: "1d",
		});
		const response = NextResponse.json({
			message: "Logged In Successfully",
			success: true,
		});
		response.cookies.set("token", token, {
			httpOnly: true,
			secure: process.env.NODE_ENV !== "development",
			sameSite: "strict",
		});

		return response;
	} catch (jwtError) {
		console.error("JWT signing failed:", jwtError);
		return NextResponse.json(
			{ error: "Authentication failed" },
			{ status: 500 }
		);
	}
}

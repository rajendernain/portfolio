import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectionDb } from "@/db/config.js";
import UserSchema from "./models/user.model";

/**
 * Clear authentication token cookie
 */
const clearTokenCookie = (response) => {
    response.cookies.set("token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict",
        expires: new Date(0),
        path: "/"
    });
    return response;
};

/**
 * Normalize path by removing trailing slashes
 */
const normalizePath = (path) => {
    if (!path) return "/";
    if (path.length > 1 && path.endsWith("/")) {
        return path.slice(0, -1);
    }
    return path;
};

/**
 * Handle CORS headers for API routes
 */
function handleCors(request, response) {
    const origin = request.headers.get('origin') || '';

    const domainUrl = process.env.DOMAIN_URL;
    const publicBaseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    const allowedOrigins = [
        domainUrl,
        publicBaseUrl,
        'http://localhost:3000',
        'https://portfolio-v4-seven.vercel.app',
        '*.vercel.app'
    ].filter(Boolean);

    const isAllowedOrigin = allowedOrigins.includes(origin) || !origin;

    if (isAllowedOrigin || process.env.NODE_ENV === 'development') {
        response.headers.set('Access-Control-Allow-Origin', origin || '*');
    }

    response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
    response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

    return response;
}



export default async function proxy(request) {
    const currentPath = request.nextUrl.pathname;
    // 1. Handle API CORS
    if (currentPath.startsWith('/api/')) {
        // Handle preflight requests
        if (request.method === 'OPTIONS') {
            const response = new NextResponse(null, { status: 204 });
            return handleCors(request, response);
        }

        const response = NextResponse.next();
        return handleCors(request, response);
    }
    const accessToken = request.cookies.get("token")?.value;
    const normalizedPath = normalizePath(currentPath);

    // Public routes that don't require authentication
    const publicPaths = ["/", "/auth/login", "/auth/register", "/auth/reset-email", "/auth/reset-password", "/auth/verify-email", "/auth/verifyemail",  "/unauthorized"];
    const isPublicRoute = publicPaths.some(
        (path) => normalizePath(path) === normalizedPath
    );

    // Build login URL with callback
    const buildLoginUrl = () => {
        const loginUrl = new URL("/auth/login", request.url);
        loginUrl.searchParams.set("callbackUrl", currentPath);
        return loginUrl;
    };

    // ========================================
    // 1. Handle Public Routes
    // ========================================
    if (isPublicRoute) {
        // If user is already authenticated and tries to access login/register, redirect to appropriate page
        if (accessToken && (normalizedPath === "/auth/login" || normalizedPath === "/auth/register")) {
            try {
                // Verify token
                const decoded = jwt.verify(accessToken, process.env.TOKEN_SECRET);
                
                // Connect to database and check if user is admin
                await connectionDb();
                const user = await UserSchema.findById(decoded.id).select("isAdmin").lean();

                if (user && user.isAdmin === true) {
                    // Admin user - redirect to admin dashboard
                    return NextResponse.redirect(new URL("/admin", request.url));
                } else {
                    // Regular user - redirect to home
                    return NextResponse.redirect(new URL("/", request.url));
                }
            } catch (error) {
                // Invalid token - clear cookie and allow access to login/register
                console.error("Token verification failed:", error.message);
                return clearTokenCookie(NextResponse.next());
            }
        }
        return NextResponse.next();
    }

    // ========================================
    // 2. Handle Protected Routes (/admin)
    // ========================================
    
    // Check if user has a token
    if (!accessToken) {
        return NextResponse.redirect(buildLoginUrl());
    }

    // Verify and decode token
    let decoded;
    try {
        decoded = jwt.verify(accessToken, process.env.TOKEN_SECRET);
    } catch (error) {
        // Token is invalid or expired - clear cookie and redirect to login
        console.error("JWT verification failed:", error.message);
        return clearTokenCookie(NextResponse.redirect(buildLoginUrl()));
    }

    // Check database to verify user is admin
    try {
        await connectionDb();
        const user = await UserSchema.findById(decoded.id).select("isAdmin username email").lean();

        if (!user) {
            // User not found in database - redirect to login
            console.warn("User not found:", decoded.id);
            return clearTokenCookie(NextResponse.redirect(buildLoginUrl()));
        }

        if (user.isAdmin !== true) {
            // User is not an admin - redirect to unauthorized page
            console.warn("Non-admin user attempted to access admin area:", user.email);
            return NextResponse.redirect(new URL("/unauthorized", request.url));
        }

        // User is admin - allow access
        return NextResponse.next();

    } catch (error) {
        // Database error or other issues
        console.error("Database error in admin check:", error);
        return clearTokenCookie(NextResponse.redirect(buildLoginUrl()));
    }
}

// Configure which routes are protected
// This middleware will run on all pages EXCEPT:
// - API routes (/api/*)
// - Static files (_next/static)
// - Image optimization files (_next/image)
// - Favicon and other assets with file extensions
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files with extensions (*.png, *.jpg, etc.)
         */
        "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
    ],
};

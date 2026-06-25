import { checkAdminPrivilege } from "@/utils/isAdmin";
import { ApiError } from "@/utils/apiError";
import logger from "@/logger/logger.config";


export default async function EnsureAdmin(request) {
    const cookieToken = request?.cookies?.get?.("token")?.value ?? request?.cookies?.get?.("token")?.value;
    const authHeader = request?.headers?.get?.("authorization") || request?.headers?.get?.("Authorization");
    const bearerToken = authHeader && typeof authHeader === "string"
        ? authHeader.replace(/^Bearer\s+/i, "").trim()
        : null;

    const token = cookieToken || bearerToken;
    logger.debug(`Token extraction: cookieToken=${!!cookieToken}, bearerToken=${!!bearerToken}, hasToken=${!!token}`);

    if (!token) {
        logger.warn("Missing authentication token", {
            hasCookies: !!request?.cookies,
            cookieKeys: request?.cookies ? Array.from(request.cookies.keys()) : []
        });
        throw ApiError.from(request, 401, "Missing authentication token or unauthorized", ["token_missing"]);
    }

    try {
        const adminCheck = await checkAdminPrivilege(request, token);

        if (!adminCheck) {
            throw ApiError.from(request, 500, "Admin check did not return a result", ["admin_check_failed"]);
        }

        // Check if token expired or is invalid
        if (!adminCheck.isAdmin && adminCheck.status === 401) {
            // Token expired or invalid - create error that will clear cookie
            const expiredError = ApiError.from(request, 401, adminCheck.error || "Token expired", ["token_expired"]);
            expiredError.clearCookie = true; // Flag to clear cookie
            throw expiredError;
        }

        if (!adminCheck.isAdmin) {
            const message = adminCheck.error ? `${adminCheck.error} - Admins Only` : "Forbidden - Admins Only";
            logger.error(message);
            throw ApiError.from(request, 403, message, adminCheck.errors || ["not_admin"]);
        }

        return adminCheck;
    } catch (err) {
        // If it's a token expiration error, mark it to clear cookie
        if (err instanceof ApiError && err.statusCode === 401) {
            err.clearCookie = true;
        }
        
        if (err instanceof ApiError) {
            throw err;
        }

        const extraMeta = {
            originalErrorName: err?.name || "Error",
            originalMessage: err?.message || String(err)
        };

        throw ApiError.from(request, 500, err?.message || "Something went wrong during admin verification", [err?.message || "internal_error"], extraMeta);
    }
}
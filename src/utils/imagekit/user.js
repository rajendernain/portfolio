import UserSchema from "@/models/user.model.js";
import logger from "@/logger/logger.config.js";

const getImageKitUsername = async (userId) => {
    if (!userId) return null;

    const user = await UserSchema.findById(userId).select("username");
    logger.info(user)
    if (!user?.username) {
        logger.warn(`ImageKit username not found for user ${userId}`);
        return null;
    }

    return user.username;
};

export { getImageKitUsername };

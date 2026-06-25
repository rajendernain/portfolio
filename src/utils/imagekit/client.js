import ImageKit from '@imagekit/nodejs';
import logger from "@/logger/logger.config";
import {
    image_kit_private_key,
    image_kit_public_key,
    image_kit_url_endpoint,
} from "@/imports/import";

let imagekitClient;

/**
 * Get or create ImageKit client instance (singleton pattern).
 * 
 * Note: ImageKit SDK v7+ uses namespaced API:
 * - Use imagekit.files.upload() instead of imagekit.upload()
 * - Use imagekit.files.delete() instead of imagekit.deleteFile()
 * - Use imagekit.files.list() instead of imagekit.listFiles()
 * 
 * @returns {ImageKit} ImageKit client instance
 * @throws {Error} If required environment variables are missing
 */
const getImageKitClient = () => {
    if (imagekitClient) {
        return imagekitClient;
    }

    const missing = [];
    if (!image_kit_public_key) missing.push("IMAGEKIT_PUBLIC_KEY");
    if (!image_kit_private_key) missing.push("IMAGEKIT_PRIVATE_KEY");
    if (!image_kit_url_endpoint) missing.push("IMAGEKIT_URL_ENDPOINT");

    if (missing.length) {
        const message = `ImageKit configuration missing: ${missing.join(", ")}`;
        logger.error(message);
        throw new Error(message);
    }

    imagekitClient = new ImageKit({
        publicKey: image_kit_public_key,
        privateKey: image_kit_private_key,
        urlEndpoint: image_kit_url_endpoint,
    });

    return imagekitClient;
};

export { getImageKitClient };

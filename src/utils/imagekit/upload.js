import { ApiError } from "@/utils/apiError";
import logger from "@/logger/logger.config";
import { getImageKitClient } from "@/utils/imagekit/client";
import ImageKit from '@imagekit/nodejs';

const { toFile } = ImageKit;

const createApiError = (request, statusCode, message, errors = [], meta = {}) => {
    if (request) {
        return ApiError.from(request, statusCode, message, errors, meta);
    }
    return new ApiError(statusCode, message, errors, meta);
};

const parseBoolean = (value) => {
    if (value === undefined || value === null) return undefined;
    if (typeof value === "boolean") return value;
    const normalized = String(value).toLowerCase().trim();
    if (normalized === "true" || normalized === "1") return true;
    if (normalized === "false" || normalized === "0") return false;
    return undefined;
};

const parseTags = (formData) => {
    const rawTags = formData.getAll("tags");
    if (!rawTags || rawTags.length === 0) return [];
    return rawTags
        .flatMap((value) => String(value).split(","))
        .map((tag) => tag.trim())
        .filter(Boolean);
};

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const assertImageFile = (file) => {
    const mimeType = file?.type;
    if (mimeType && !mimeType.startsWith("image/")) {
        throw new ApiError(400, "Only image uploads are supported");
    }
    
    // Check file size
    if (file?.size && file.size > MAX_FILE_SIZE) {
        const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
        throw new ApiError(400, `File size (${sizeMB}MB) exceeds ${MAX_FILE_SIZE / (1024 * 1024)}MB limit. Please compress the image before uploading.`);
    }
};

const resolveUploadFile = async (file) => {
    if (!file) {
        throw new ApiError(400, "file is required");
    }

    // Already a Buffer - return as-is
    if (Buffer.isBuffer(file)) {
        return file;
    }

    // String (URL or base64) - return as-is
    if (typeof file === "string") {
        return file;
    }

    // ArrayBuffer - convert efficiently
    if (file instanceof ArrayBuffer) {
        return Buffer.from(file);
    }

    // File/Blob object - convert to Buffer efficiently
    if (typeof file.arrayBuffer === "function") {
        const arrayBuffer = await file.arrayBuffer();
        return Buffer.from(arrayBuffer);
    }

    // Stream support for very large files
    if (file.stream && typeof file.stream === "function") {
        const chunks = [];
        const reader = file.stream().getReader();
        
        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                chunks.push(value);
            }
            return Buffer.concat(chunks);
        } finally {
            reader.releaseLock();
        }
    }

    throw new ApiError(400, "Unsupported file type for upload");
};

const resolveFileName = (fileName, file) => {
    if (fileName) return String(fileName);
    if (file?.name) return String(file.name);
    return `upload-${Date.now()}`;
};

const parseImageUploadFormData = (formData) => {
    if (!formData || typeof formData.get !== "function") {
        throw new ApiError(400, "Invalid form data");
    }

    const file = formData.get("file");
    if (!file || typeof file === "string") {
        throw new ApiError(400, "file is required");
    }

    assertImageFile(file);

    return {
        file,
        fileName: resolveFileName(formData.get("fileName"), file),
        folder: formData.get("folder")?.toString() || undefined,
        tags: parseTags(formData),
        useUniqueFileName: parseBoolean(formData.get("useUniqueFileName")),
        isPrivateFile: parseBoolean(formData.get("isPrivateFile")),
    };
};

const ACTION_SEGMENT_PATTERN = /^(get|post|update|delete|patch|put|bulk|upload|create|remove)/i;

const normalizeFolderSegment = (segment) => {
    if (!segment) return "";
    return segment
        .replace(/[^a-z0-9-_]/gi, "-")
        .replace(/-{2,}/g, "-")
        .replace(/^[-_]+|[-_]+$/g, "");
};

const splitFolderSegments = (folder) => {
    if (!folder || typeof folder !== "string") return [];
    return folder
        .split("/")
        .filter(Boolean)
        .map(normalizeFolderSegment)
        .filter(Boolean);
};

const deriveFolderSegmentsFromRequest = (request) => {
    if (!request) return [];
    try {
        const pathname = request.nextUrl?.pathname || new URL(request.url).pathname;
        if (!pathname) return [];

        const segments = pathname.split("/").filter(Boolean);
        if (segments[0] === "api") {
            segments.shift();
        }

        const folderSegments = [];
        for (const segment of segments) {
            if (ACTION_SEGMENT_PATTERN.test(segment)) {
                break;
            }
            const normalized = normalizeFolderSegment(segment);
            if (normalized) {
                folderSegments.push(normalized);
            }
        }

        if (!folderSegments.length) return [];
        return folderSegments;
    } catch (error) {
        return [];
    }
};

const resolveFolder = ({ folder, request, username }) => {
    const normalizedUsername = normalizeFolderSegment(username);
    const routeSegments = deriveFolderSegmentsFromRequest(request);
    const baseSegments = ["portfolio"];

    if (normalizedUsername) {
        baseSegments.push(normalizedUsername);
    }

    const providedSegments = splitFolderSegments(folder);
    if (providedSegments.length) {
        if (providedSegments[0] === "portfolio") {
            const remainder = providedSegments.slice(1);
            if (normalizedUsername && remainder[0] !== normalizedUsername) {
                return `/${["portfolio", normalizedUsername, ...remainder].join("/")}`;
            }
            return `/${["portfolio", ...remainder].join("/")}`;
        }
        return `/${[...baseSegments, ...providedSegments].join("/")}`;
    }

    if (routeSegments.length) {
        if (routeSegments[0] === "portfolio") {
            return `/${[...baseSegments, ...routeSegments.slice(1)].join("/")}`;
        }
        return `/${[...baseSegments, ...routeSegments].join("/")}`;
    }

    return `/${baseSegments.join("/")}`;
};

const uploadImage = async ({
    file,
    fileName,
    folder,
    tags,
    useUniqueFileName,
    isPrivateFile,
    request,
    username,
}) => {
    // ImageKit v7+ requires specific file formats
    // Buffers must be wrapped with toFile() helper
    let uploadFile;
    
    if (typeof file === 'string') {
        // URL or base64 string - pass as-is
        uploadFile = file;
    } else if (file && typeof file.arrayBuffer === 'function') {
        // File/Blob from FormData - convert to Buffer then wrap with toFile
        const buffer = await resolveUploadFile(file);
        const resolvedFileName = resolveFileName(fileName, file);
        uploadFile = await toFile(buffer, resolvedFileName);
        console.log('Converted File/Blob to ImageKit file using toFile()');
    } else if (Buffer.isBuffer(file)) {
        // Already a Buffer - wrap with toFile
        const resolvedFileName = resolveFileName(fileName, file);
        uploadFile = await toFile(file, resolvedFileName);
        console.log('Wrapped Buffer with toFile()');
    } else {
        // Other types (Response, Stream, etc) - pass as-is
        uploadFile = file;
        console.log('Using file as-is (Stream/Response type)');
    }
    
    const resolvedFolder = resolveFolder({ folder, request, username });
    const options = {
        file: uploadFile,
        fileName: resolveFileName(fileName, file),
    };

    if (resolvedFolder) options.folder = resolvedFolder;
    if (tags && tags.length) options.tags = tags;
    if (typeof useUniqueFileName === "boolean") {
        options.useUniqueFileName = useUniqueFileName;
    }
    if (typeof isPrivateFile === "boolean") {
        options.isPrivateFile = isPrivateFile;
    }
    
    console.log('ImageKit upload options:', {
        hasFile: !!options.file,
        fileType: typeof options.file,
        fileName: options.fileName,
        folder: options.folder
    });

    const imagekit = getImageKitClient();
    return imagekit.files.upload(options);
};

const saveImageUrl = async ({
    model,
    doc,
    query,
    uploadResult,
    imageField = "imageUrl",
    fileIdField,
    extraUpdate = {},
    updateOptions = {},
}) => {
    if (!uploadResult?.url) {
        throw new ApiError(500, "Upload result missing url");
    }

    const updatePayload = {
        ...extraUpdate,
        [imageField]: uploadResult.url,
    };

    if (fileIdField) {
        updatePayload[fileIdField] = uploadResult.fileId;
    }

    if (doc && typeof doc.save === "function") {
        Object.assign(doc, updatePayload);
        return doc.save();
    }

    if (!model || typeof model.findOneAndUpdate !== "function") {
        throw new ApiError(500, "Invalid model for image update");
    }

    if (!query || typeof query !== "object") {
        throw new ApiError(400, "query is required to update image url");
    }

    const savedDoc = await model.findOneAndUpdate(
        query,
        { $set: updatePayload },
        { new: true, runValidators: true, ...updateOptions }
    );

    if (!savedDoc) {
        throw new ApiError(404, "Document not found for image update");
    }

    return savedDoc;
};

const uploadImageAndSave = async ({
    file,
    fileName,
    folder,
    tags,
    useUniqueFileName,
    isPrivateFile,
    request,
    username,
    model,
    doc,
    query,
    imageField,
    fileIdField,
    extraUpdate,
    updateOptions,
}) => {
    const uploadResult = await uploadImage({
        file,
        fileName,
        folder,
        tags,
        useUniqueFileName,
        isPrivateFile,
        request,
        username,
    });

    const savedDoc = await saveImageUrl({
        model,
        doc,
        query,
        uploadResult,
        imageField,
        fileIdField,
        extraUpdate,
        updateOptions,
    });

    return { uploadResult, savedDoc };
};

const mapImageKitError = (error, request, fallbackMessage = "Image upload failed") => {
    if (error instanceof ApiError) {
        return error;
    }

    const statusCode =
        Number(error?.response?.status) ||
        Number(error?.statusCode) ||
        500;

    const responseData = error?.response?.data;
    const errors = [];
    if (typeof responseData === "string") {
        errors.push(responseData);
    } else if (responseData?.message) {
        errors.push(responseData.message);
    }

    const meta = {
        imagekit: {
            status: error?.response?.status,
            help: error?.help,
            code: error?.code || responseData?.code,
        },
    };

    const apiError = createApiError(
        request,
        statusCode,
        error?.message || fallbackMessage,
        errors,
        meta
    );

    logger.error(`ImageKit error: ${apiError.message}`);
    return apiError;
};

export {
    parseImageUploadFormData,
    uploadImage,
    uploadImageAndSave,
    saveImageUrl,
    mapImageKitError,
    MAX_FILE_SIZE,
};
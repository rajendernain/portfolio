/**
 * Client-side image compression utility
 * Compresses images before upload to improve upload speed
 */

/**
 * Compress an image file
 * @param {File} file - The image file to compress
 * @param {Object} options - Compression options
 * @param {number} options.maxSizeMB - Maximum size in MB (default: 2)
 * @param {number} options.maxWidthOrHeight - Maximum width or height (default: 1920)
 * @param {number} options.quality - Image quality 0-1 (default: 0.8)
 * @returns {Promise<File>} Compressed image file
 */
export async function compressImage(file, options = {}) {
    const {
        maxSizeMB = 2,
        maxWidthOrHeight = 1920,
        quality = 0.8,
    } = options;

    // Skip if not an image
    if (!file || !file.type || !file.type.startsWith('image/')) {
        console.warn('Skipping compression: not an image file');
        return file;
    }

    // Skip if already small enough
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB <= maxSizeMB) {
        console.log(`Skipping compression: file already small (${fileSizeMB.toFixed(2)}MB <= ${maxSizeMB}MB)`);
        return file;
    }
    
    console.log(`Starting compression: ${fileSizeMB.toFixed(2)}MB -> target ${maxSizeMB}MB`);

    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.onload = (e) => {
            const img = new Image();

            img.onerror = () => {
                reject(new Error('Failed to load image'));
            };

            img.onload = () => {
                try {
                    // Calculate new dimensions
                    let width = img.width;
                    let height = img.height;

                    if (width > maxWidthOrHeight || height > maxWidthOrHeight) {
                        if (width > height) {
                            height = (height / width) * maxWidthOrHeight;
                            width = maxWidthOrHeight;
                        } else {
                            width = (width / height) * maxWidthOrHeight;
                            height = maxWidthOrHeight;
                        }
                    }

                    // Create canvas and compress
                    const canvas = document.createElement('canvas');
                    canvas.width = width;
                    canvas.height = height;

                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);

                    // Convert to blob
                    canvas.toBlob(
                        (blob) => {
                            if (!blob) {
                                reject(new Error('Failed to compress image'));
                                return;
                            }

                            // Create new file from blob with proper metadata
                            const fileName = file.name || `compressed-${Date.now()}.jpg`;
                            const mimeType = blob.type || file.type || 'image/jpeg';
                            
                            const compressedFile = new File([blob], fileName, {
                                type: mimeType,
                                lastModified: Date.now(),
                            });

                            // Ensure file has required properties
                            if (!compressedFile.size || compressedFile.size === 0) {
                                console.error('Compressed file is empty');
                                reject(new Error('Compressed file is empty'));
                                return;
                            }
                            
                            console.log('Compression successful:', {
                                originalSize: (file.size / 1024).toFixed(2) + 'KB',
                                compressedSize: (compressedFile.size / 1024).toFixed(2) + 'KB',
                                fileName: compressedFile.name,
                                type: compressedFile.type
                            });

                            resolve(compressedFile);
                        },
                        file.type,
                        quality
                    );
                } catch (error) {
                    reject(error);
                }
            };

            img.src = e.target.result;
        };

        reader.readAsDataURL(file);
    });
}

/**
 * Get image file info
 * @param {File} file - The image file
 * @returns {Promise<Object>} Image dimensions and size info
 */
export async function getImageInfo(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.onload = (e) => {
            const img = new Image();

            img.onerror = () => {
                reject(new Error('Failed to load image'));
            };

            img.onload = () => {
                resolve({
                    width: img.width,
                    height: img.height,
                    sizeMB: (file.size / (1024 * 1024)).toFixed(2),
                    type: file.type,
                    name: file.name,
                });
            };

            img.src = e.target.result;
        };

        reader.readAsDataURL(file);
    });
}

/**
 * Validate image file
 * @param {File} file - The file to validate
 * @param {Object} options - Validation options
 * @returns {Object} Validation result
 */
export function validateImageFile(file, options = {}) {
    const {
        maxSizeMB = 10,
        allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
    } = options;

    const errors = [];

    if (!file) {
        errors.push('No file selected');
        return { valid: false, errors };
    }

    if (!allowedTypes.includes(file.type)) {
        errors.push(`Invalid file type. Allowed: ${allowedTypes.join(', ')}`);
    }

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSizeMB) {
        errors.push(`File size (${fileSizeMB.toFixed(2)}MB) exceeds ${maxSizeMB}MB limit`);
    }

    return {
        valid: errors.length === 0,
        errors,
        sizeMB: fileSizeMB.toFixed(2),
    };
}

import cloudinary from '../config/cloudinary.js';
import { HttpError, validImage } from './validation.js';

export function uploadImage(file) {

    if (!validImage(file.buffer, file.mimetype)) {
        throw new HttpError(415, 'Invalid image signature');
    }

    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            {
                folder: 'droplive',
                resource_type: 'image',
                allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
                timeout:120000
            },
            (error, result) => {

                if (error || !result) {
                    console.error('Cloudinary Error:', error);

                    return reject(
                        new HttpError(502, 'Cloudinary upload failed')
                    );
                }

                resolve({
                    fileUrl: result.secure_url,
                    publicId: result.public_id
                });
            }
        );

        stream.on('error', (error) => {
            console.error('Stream Error:', error);

            reject(
                new HttpError(502, 'Cloudinary upload failed')
            );
        });

        stream.end(file.buffer);
    });
}

export async function deleteImage(id) {

    const result = await cloudinary.uploader.destroy(id, {
        resource_type: 'image',
        invalidate: true
    });

    if (!['ok', 'not found'].includes(result.result)) {
        throw new HttpError(502, 'Cloudinary deletion failed');
    }
}

export async function cleanupImage(id) {
    try {
        await deleteImage(id);
    } catch {
        console.error('Manual Cloudinary cleanup required:', id);
    }
}
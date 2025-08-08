import { v2 as cloudinary } from 'cloudinary';
import logger from './logger.js';
import dotenv from 'dotenv';

// Load .env variables (must be called before accessing process.env)
dotenv.config();

// ✅ Config Cloudinary with correctly cased env vars
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// ✅ Debug log to confirm
console.log('✅ Cloudinary Configured | API Key:', process.env.CLOUDINARY_API_KEY);

const uploadMediaToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'auto' },
      (error, result) => {
        if (error) {
          logger.error('❌ Error uploading media to Cloudinary:', error);
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    uploadStream.end(file.buffer);
  });
};

const deleteMediaFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    logger.info('✅ Media successfully deleted from Cloudinary:', publicId);
    return result;
  } catch (error) {
    logger.error('❌ Error deleting media from Cloudinary:', error);
    throw error;
  }
};

export { uploadMediaToCloudinary, deleteMediaFromCloudinary };

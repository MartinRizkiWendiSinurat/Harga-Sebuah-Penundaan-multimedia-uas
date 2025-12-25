// src/config/cloudinary.js
// Cloudinary configuration untuk React app

export const cloudinaryConfig = {
  cloudName: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME,
  apiKey: process.env.REACT_APP_CLOUDINARY_API_KEY,
};

// Helper function untuk generate video URL
export const getVideoUrl = (publicId, options = {}) => {
  const { cloudName } = cloudinaryConfig;
  const {
    quality = 'auto',
    format = 'auto',
    width = 'auto',
  } = options;

  return `https://res.cloudinary.com/${cloudName}/video/upload/q_${quality},f_${format},w_${width}/${publicId}`;
};

// Helper function untuk generate thumbnail
export const getThumbnailUrl = (publicId, options = {}) => {
  const { cloudName } = cloudinaryConfig;
  const {
    width = 400,
    height = 600,
  } = options;

  return `https://res.cloudinary.com/${cloudName}/video/upload/w_${width},h_${height},c_fill,so_0/${publicId}.jpg`;
};

export default cloudinaryConfig;

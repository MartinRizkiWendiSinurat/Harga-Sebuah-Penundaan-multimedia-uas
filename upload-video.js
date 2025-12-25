// upload-video.js
// Script helper untuk upload video ke Cloudinary via Node.js
// 
// CARA MENGGUNAKAN:
// 1. npm install cloudinary
// 2. Edit variabel di bawah dengan credentials Anda
// 3. node upload-video.js

const cloudinary = require('cloudinary').v2;
const path = require('path');

// ========================================
// EDIT BAGIAN INI DENGAN CREDENTIALS ANDA
// ========================================
cloudinary.config({
  cloud_name: 'YOUR_CLOUD_NAME',    // ← GANTI!
  api_key: 'YOUR_API_KEY',          // ← GANTI!
  api_secret: 'YOUR_API_SECRET',    // ← GANTI!
});

// Path ke video yang mau diupload
const VIDEO_PATH = './video.mp4';  // ← GANTI dengan path video Anda!

// Public ID untuk video (akan jadi identifier di Cloudinary)
const PUBLIC_ID = 'movies/my-video';  // ← GANTI dengan ID yang diinginkan!

// ========================================
// SCRIPT UPLOAD (JANGAN EDIT)
// ========================================

console.log('🚀 Starting video upload to Cloudinary...');
console.log(`📁 File: ${VIDEO_PATH}`);
console.log(`🆔 Public ID: ${PUBLIC_ID}`);
console.log('⏳ Please wait, this may take several minutes...\n');

cloudinary.uploader.upload_large(
  VIDEO_PATH,
  {
    resource_type: 'video',
    public_id: PUBLIC_ID,
    chunk_size: 6000000, // 6MB chunks
    // Optional: Add tags
    tags: ['netflix-clone', 'movie'],
    // Optional: Eager transformation for faster first view
    eager: [
      { width: 1920, height: 1080, crop: 'limit', quality: 'auto' }
    ],
    eager_async: true,
  },
  (error, result) => {
    if (error) {
      console.error('❌ Upload failed!');
      console.error(error);
      process.exit(1);
    }

    console.log('\n✅ Upload successful!');
    console.log('═══════════════════════════════════════════');
    console.log(`📦 Public ID: ${result.public_id}`);
    console.log(`🔗 Secure URL: ${result.secure_url}`);
    console.log(`📏 Duration: ${result.duration} seconds`);
    console.log(`📊 Size: ${(result.bytes / 1024 / 1024).toFixed(2)} MB`);
    console.log(`🎬 Format: ${result.format}`);
    console.log('═══════════════════════════════════════════');
    console.log('\n📝 Copy Public ID ini ke src/data/videos.js:');
    console.log(`   publicId: "${result.public_id}"`);
    console.log('\n🎉 Done! You can now use this video in your app.');
  }
);

// Progress tracking (optional)
cloudinary.uploader.upload_stream(
  {
    resource_type: 'video',
  }
).on('progress', (progress) => {
  console.log(`📊 Upload progress: ${progress.percent}%`);
});

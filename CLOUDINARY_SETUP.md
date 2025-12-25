# 🎥 PANDUAN LENGKAP - Cloudinary Video Hosting

## 📋 Daftar Isi
1. [Setup Akun Cloudinary](#setup-akun-cloudinary)
2. [Upload Video ke Cloudinary](#upload-video)
3. [Struktur Folder Project](#struktur-folder)
4. [Instalasi Dependencies](#instalasi)
5. [Implementasi Code](#implementasi)
6. [Testing](#testing)

---

## 🚀 Setup Akun Cloudinary

### Langkah 1: Daftar Akun (GRATIS)

1. Buka: https://cloudinary.com/users/register/free
2. Daftar dengan email/Google
3. Verifikasi email
4. Login ke Dashboard

### Langkah 2: Ambil Credentials

Setelah login, Anda akan melihat dashboard dengan informasi:

```
Cloud Name: your_cloud_name
API Key: 123456789012345
API Secret: xxxxxxxxxxxxxxxxxxxxx
```

**SIMPAN INFORMASI INI!** Kita akan pakai nanti.

### Free Plan Limit:
- ✅ 25 GB Storage
- ✅ 25 GB Bandwidth/bulan
- ✅ 25,000 transformations/bulan
- ✅ Unlimited videos

---

## 📤 Upload Video ke Cloudinary

### Method 1: Upload via Dashboard (Mudah)

1. **Login ke Cloudinary Dashboard**
   - https://cloudinary.com/console

2. **Klik "Media Library"** (menu kiri)

3. **Klik tombol "Upload"**
   - Pilih "File" atau drag & drop video Anda
   - Upload video 5GB (bisa memakan waktu 10-30 menit tergantung koneksi)

4. **Tunggu Upload Selesai**
   - Anda akan melihat video di Media Library

5. **Ambil Public ID**
   - Klik video yang sudah diupload
   - Lihat "Public ID" (contoh: `samples/sea-turtle` atau `movies/stranger-things`)
   - SIMPAN Public ID ini!

### Method 2: Upload via CLI (Advanced)

```bash
# Install Cloudinary CLI
npm install -g cloudinary-cli

# Login
cld config

# Upload video
cld uploader upload video.mp4 -f public_id=movies/my-video
```

### Method 3: Upload via API (Programmatic)

```javascript
// upload-video.js
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: 'your_cloud_name',
  api_key: 'your_api_key',
  api_secret: 'your_api_secret'
});

cloudinary.uploader.upload_large('video.mp4', {
  resource_type: 'video',
  public_id: 'movies/my-video',
  chunk_size: 6000000
}, (error, result) => {
  console.log(result);
});
```

---

## 📁 Struktur Folder Project

```
netflix-clone-cloudinary/
│
├── 📄 .env                          # Cloudinary credentials (JANGAN COMMIT!)
├── 📄 .gitignore
├── 📄 package.json
├── 📄 README.md
├── 📄 CLOUDINARY_SETUP.md
│
├── 📁 public/
│   └── index.html
│
└── 📁 src/
    │
    ├── 📁 config/
    │   └── cloudinary.js           # Cloudinary configuration
    │
    ├── 📁 data/
    │   └── videos.js                # Database video
    │
    ├── 📁 components/
    │   ├── Navbar.js
    │   ├── Navbar.css
    │   ├── Banner.js
    │   ├── Banner.css
    │   ├── Row.js
    │   ├── Row.css
    │   ├── MovieCard.js
    │   ├── MovieCard.css
    │   ├── VideoPlayer.js           # NEW: Cloudinary video player
    │   └── VideoPlayer.css
    │
    ├── 📁 pages/
    │   ├── Home.js
    │   ├── Home.css
    │   ├── Player.js                # Updated untuk Cloudinary
    │   └── Player.css
    │
    ├── App.js
    ├── App.css
    ├── index.js
    └── index.css
```

---

## 🔧 Instalasi

### Langkah 1: Buat Project React

```bash
npx create-react-app netflix-clone-cloudinary
cd netflix-clone-cloudinary
```

### Langkah 2: Install Dependencies

```bash
npm install cloudinary-react cloudinary-core react-router-dom
```

**Package yang diinstall:**
- `cloudinary-react` - React components untuk Cloudinary
- `cloudinary-core` - Core Cloudinary SDK
- `react-router-dom` - Routing

### Langkah 3: Buat File .env

Buat file `.env` di root project:

```bash
# .env
REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
REACT_APP_CLOUDINARY_API_KEY=your_api_key
```

**⚠️ PENTING:** 
- Ganti `your_cloud_name` dan `your_api_key` dengan milik Anda
- JANGAN commit file .env ke GitHub!

### Langkah 4: Update .gitignore

Pastikan `.gitignore` berisi:

```
# .gitignore
node_modules/
.env
.env.local
build/
```

---

## 💻 Implementasi Code

Sekarang saya akan generate semua file yang dibutuhkan...

---

## 🎯 Cara Menggunakan

1. **Setup Cloudinary Account** (gratis)
2. **Upload video Anda** (5GB) via dashboard
3. **Copy Cloud Name dan Public ID**
4. **Clone/download project ini**
5. **Setup .env file** dengan credentials Anda
6. **Install dependencies:** `npm install`
7. **Update `src/data/videos.js`** dengan Public ID video Anda
8. **Jalankan:** `npm start`

---

## 📊 Monitoring Usage

Cek usage Anda di:
https://cloudinary.com/console/usage

Monitor:
- Storage used
- Bandwidth used
- Transformations used

Jika mendekati limit, consider upgrade atau compress video.

---

## 🎬 Video Organization di Cloudinary

Recommend folder structure di Cloudinary:

```
cloudinary-media-library/
├── movies/
│   ├── stranger-things
│   ├── breaking-bad
│   └── dark
│
├── series/
│   ├── got-s01e01
│   ├── got-s01e02
│   └── ...
│
└── trailers/
    ├── trailer-1
    └── trailer-2
```

Upload dengan Public ID yang organized:
- `movies/stranger-things`
- `series/got-s01e01`
- `trailers/avengers`

---

## 💡 Tips Optimization

### 1. Compress Video Sebelum Upload

```bash
# Menggunakan FFmpeg
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac output.mp4
```

Ini bisa reduce size 50-70% tanpa quality loss signifikan.

### 2. Adaptive Streaming

Cloudinary otomatis provide adaptive bitrate streaming untuk koneksi yang berbeda.

### 3. Lazy Loading

Video hanya di-load saat user mau play, bukan saat page load.

### 4. Transformations

Cloudinary bisa resize, crop, atau adjust quality on-the-fly:

```javascript
<Video 
  cloudName="your_cloud" 
  publicId="video_id"
  quality="auto"  // Auto quality
  width="auto"    // Auto width
/>
```

---

## 🚀 Deploy ke Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Build project
npm run build

# Deploy
vercel

# Set environment variables di Vercel Dashboard:
# REACT_APP_CLOUDINARY_CLOUD_NAME
# REACT_APP_CLOUDINARY_API_KEY
```

---

## 🔒 Security Best Practices

1. **JANGAN** commit file .env
2. **JANGAN** expose API Secret di frontend
3. **Gunakan** signed URLs untuk video private
4. **Set** access control di Cloudinary dashboard
5. **Monitor** usage regularly

---

## 📞 Support

Dokumentasi Cloudinary:
- Docs: https://cloudinary.com/documentation
- React SDK: https://cloudinary.com/documentation/react_integration
- Video Player: https://cloudinary.com/documentation/video_player

---

**File lengkap akan dibuat di langkah selanjutnya!**

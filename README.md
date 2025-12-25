# 🎬 Netflix Clone dengan Cloudinary Video Hosting

Project Netflix Clone dengan integrasi **Cloudinary** untuk hosting video hingga 5GB gratis!

## ✨ Fitur

- ✅ **Cloudinary Video Hosting** - Upload video hingga 5GB gratis
- ✅ **Adaptive Streaming** - Otomatis adjust quality berdasarkan koneksi
- ✅ **Video Player** - Custom player dengan Cloudinary
- ✅ **Banner Poster** - Poster film besar dengan tombol play
- ✅ **Movie Cards** - Hover effect dan navigasi
- ✅ **Responsive Design** - Mobile friendly
- ✅ **React Router** - Smooth navigation

## 📦 Free Plan Cloudinary

- 25 GB Storage
- 25 GB Bandwidth/bulan
- 25,000 Transformations/bulan
- Unlimited videos

## 🚀 Quick Start

### 1. Setup Cloudinary Account

1. **Daftar gratis:** https://cloudinary.com/users/register/free
2. **Login dan ambil credentials:**
   - Cloud Name
   - API Key
3. **Upload video Anda (5GB)** via Dashboard → Media Library → Upload

### 2. Setup Project

```bash
# Clone atau extract project
cd netflix-clone-cloudinary

# Install dependencies
npm install

# Copy .env.example ke .env
cp .env.example .env

# Edit .env dan isi dengan credentials Anda
# REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
# REACT_APP_CLOUDINARY_API_KEY=your_api_key
```

### 3. Update Video Data

Edit file: `src/data/videos.js`

Ganti semua `publicId: "samples/sea-turtle"` dengan Public ID video Anda:

```javascript
export const videos = {
  1: {
    id: 1,
    title: "Film Saya",
    publicId: "movies/my-video", // ← GANTI INI!
    description: "Deskripsi film...",
    // ...
  }
};
```

**Cara mendapatkan Public ID:**
1. Login ke Cloudinary Dashboard
2. Buka Media Library
3. Klik video yang sudah diupload
4. Copy "Public ID" (contoh: `movies/stranger-things`)

### 4. Jalankan

```bash
npm start
```

Browser akan buka di: **http://localhost:3000**

## 📁 Struktur Folder

```
netflix-clone-cloudinary/
│
├── .env.example              # Template environment variables
├── .env                      # Your Cloudinary credentials (DON'T COMMIT!)
├── .gitignore
├── package.json
├── README.md
├── CLOUDINARY_SETUP.md       # Panduan detail Cloudinary
│
├── public/
│   └── index.html
│
└── src/
    ├── config/
    │   └── cloudinary.js     # Cloudinary configuration
    │
    ├── data/
    │   └── videos.js         # Database video (EDIT THIS!)
    │
    ├── components/
    │   ├── Navbar.js
    │   ├── Banner.js
    │   ├── Row.js
    │   ├── MovieCard.js
    │   ├── VideoPlayer.js    # Cloudinary video player
    │   └── (CSS files)
    │
    ├── pages/
    │   ├── Home.js
    │   └── Player.js         # Video player page
    │
    ├── App.js
    └── index.js
```

## 🎯 Cara Upload Video ke Cloudinary

### Method 1: Via Dashboard (Termudah)

1. Login ke https://cloudinary.com/console
2. Klik **Media Library** (sidebar kiri)
3. Klik tombol **Upload**
4. Drag & drop video Anda (5GB)
5. Tunggu upload selesai (bisa 10-30 menit)
6. Klik video → Copy **Public ID**
7. Paste Public ID ke `src/data/videos.js`

### Method 2: Via CLI

```bash
# Install Cloudinary CLI
npm install -g cloudinary-cli

# Login
cld config

# Upload video
cld uploader upload video.mp4 -f public_id=movies/my-video
```

## 🎨 Customisasi

### 1. Ganti Data Film

Edit: `src/data/videos.js`

```javascript
export const videos = {
  1: {
    id: 1,
    title: "Judul Film Baru",
    publicId: "movies/your-video-id", // Public ID dari Cloudinary
    description: "Deskripsi baru...",
    year: "2024",
    rating: "13+",
    duration: "2h 30m",
    genre: "Action, Thriller"
  }
};
```

### 2. Ganti Banner

Edit: `src/data/videos.js` → `featuredMovie`

```javascript
export const featuredMovie = {
  title: "Film Banner",
  publicId: "movies/banner-video",
  backdrop: "https://link-to-backdrop-image.jpg",
  // ...
};
```

### 3. Tambah Kategori

Edit: `src/data/videos.js` → `movieCategories`

```javascript
export const movieCategories = {
  horror: [
    { id: 20, title: "Horror 1", publicId: "movies/horror-1", ... },
    // ...
  ]
};
```

Lalu di `src/pages/Home.js`:

```javascript
<Row title="Film Horror" movies={movieCategories.horror} />
```

## 🔧 Environment Variables

File `.env` harus berisi:

```env
REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
REACT_APP_CLOUDINARY_API_KEY=your_api_key
```

**⚠️ PENTING:**
- JANGAN commit file `.env` ke GitHub!
- File `.env` sudah ada di `.gitignore`
- API Secret TIDAK dibutuhkan di frontend

## 📊 Monitor Usage

Cek usage Cloudinary Anda di:
https://cloudinary.com/console/usage

Monitor:
- **Storage:** Berapa GB terpakai
- **Bandwidth:** Berapa GB ditransfer
- **Transformations:** Berapa kali video di-process

Free plan:
- 25 GB storage
- 25 GB bandwidth/bulan
- 25,000 transformations/bulan

## 🚀 Deploy ke Vercel

### 1. Build Project

```bash
npm run build
```

### 2. Deploy

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### 3. Set Environment Variables

Di Vercel Dashboard:
- Settings → Environment Variables
- Tambahkan:
  - `REACT_APP_CLOUDINARY_CLOUD_NAME`
  - `REACT_APP_CLOUDINARY_API_KEY`

## 💡 Tips Optimization

### 1. Compress Video Sebelum Upload

Reduce ukuran file 50-70% tanpa quality loss:

```bash
# Install FFmpeg
# Windows: https://ffmpeg.org/download.html
# Mac: brew install ffmpeg
# Linux: sudo apt install ffmpeg

# Compress video
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac output.mp4
```

### 2. Organize Videos

Gunakan folder structure di Cloudinary:

```
movies/
  - action/
    - extraction
    - john-wick
  - drama/
    - forrest-gump
  - horror/
    - the-conjuring
```

Upload dengan Public ID: `movies/action/extraction`

### 3. Use Thumbnails

Cloudinary auto-generate thumbnails dari video:

```javascript
// Thumbnail dari video
https://res.cloudinary.com/YOUR_CLOUD/video/upload/w_400,h_600,c_fill,so_0/movies/my-video.jpg
```

## 🐛 Troubleshooting

### Video tidak muncul?

1. **Cek .env file:**
   - Pastikan Cloud Name benar
   - Restart server: `npm start`

2. **Cek Public ID:**
   - Copy dari Cloudinary Dashboard
   - Paste exact ke `videos.js`

3. **Cek Console:**
   - Buka Developer Tools (F12)
   - Lihat error di Console tab

### Upload video gagal?

1. **Cek ukuran:** Max 5GB untuk single upload
2. **Cek format:** Support MP4, MOV, AVI, etc
3. **Cek koneksi:** Upload memakan waktu lama
4. **Retry:** Coba upload ulang

### Environment variables tidak terbaca?

```bash
# Restart development server
npm start
```

Environment variables harus dimulai dengan `REACT_APP_`

## 📚 Resources

- **Cloudinary Docs:** https://cloudinary.com/documentation
- **React Integration:** https://cloudinary.com/documentation/react_integration
- **Video Player:** https://cloudinary.com/documentation/video_player
- **Upload API:** https://cloudinary.com/documentation/upload_videos

## 🔒 Security

- ✅ `.env` sudah di `.gitignore`
- ✅ API Key aman (read-only di frontend)
- ✅ API Secret TIDAK digunakan di frontend
- ✅ Videos bisa di-set private di Cloudinary

## 📞 Support

Butuh bantuan? Lihat:
- `CLOUDINARY_SETUP.md` - Panduan lengkap setup
- Cloudinary Support: https://support.cloudinary.com

## 📄 License

MIT License - Free to use for learning and development.

---

**Happy Coding! 🎬**

Made with ❤️ using React + Cloudinary

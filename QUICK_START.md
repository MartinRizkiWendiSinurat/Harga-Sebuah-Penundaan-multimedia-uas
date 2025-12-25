# 🚀 QUICK START - Cloudinary Video Hosting

## Setup dalam 10 Menit!

### 1️⃣ Daftar Cloudinary (2 menit)

```
1. Buka: https://cloudinary.com/users/register/free
2. Daftar dengan email atau Google
3. Verifikasi email
4. Login ke Dashboard
```

### 2️⃣ Upload Video (5-30 menit tergantung size)

```
1. Dashboard → Media Library
2. Klik "Upload"
3. Drag & drop video 5GB Anda
4. Tunggu upload selesai
5. Klik video → Copy "Public ID"
   Contoh: movies/my-video
```

### 3️⃣ Ambil Credentials (1 menit)

Di Dashboard, copy:
- **Cloud Name:** your_cloud_name
- **API Key:** 123456789012345

### 4️⃣ Setup Project (2 menit)

```bash
# Extract project
cd netflix-clone-cloudinary

# Install
npm install

# Copy template .env
cp .env.example .env

# Edit .env dengan text editor, isi:
REACT_APP_CLOUDINARY_CLOUD_NAME=your_cloud_name
REACT_APP_CLOUDINARY_API_KEY=your_api_key
```

### 5️⃣ Update Video Data (2 menit)

Edit file: `src/data/videos.js`

Ganti:
```javascript
publicId: "samples/sea-turtle"
```

Menjadi:
```javascript
publicId: "movies/my-video"  // Public ID Anda
```

### 6️⃣ Jalankan! (10 detik)

```bash
npm start
```

✅ **DONE!** Browser akan buka di http://localhost:3000

---

## 📝 Checklist

- [ ] Daftar Cloudinary
- [ ] Upload video
- [ ] Copy Cloud Name & API Key
- [ ] Copy Public ID video
- [ ] Install npm
- [ ] Edit .env
- [ ] Edit videos.js
- [ ] npm start

---

## ⚡ Command Penting

```bash
npm install          # Install dependencies
npm start            # Run dev server
npm run build        # Build production
```

---

## 🎯 File yang Perlu Diedit

1. **`.env`** ← Cloudinary credentials
2. **`src/data/videos.js`** ← Public ID video

---

## 🆘 Troubleshooting Cepat

**Video tidak muncul?**
→ Cek `.env` dan restart server

**Error di console?**
→ F12 → Console → lihat error

**Public ID salah?**
→ Copy ulang dari Cloudinary dashboard

---

## 📚 Dokumentasi Lengkap

- `README.md` - Dokumentasi lengkap
- `CLOUDINARY_SETUP.md` - Tutorial detail
- https://cloudinary.com/documentation

---

**Let's Go! 🚀**

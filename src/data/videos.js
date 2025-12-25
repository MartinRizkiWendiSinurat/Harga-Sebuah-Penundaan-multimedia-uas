// src/data/videos.js
// Database video yang tersimpan di Cloudinary

// PENTING: Ganti publicId dengan Public ID video Anda di Cloudinary!
// Cara mendapatkan Public ID:
// 1. Login ke Cloudinary Dashboard
// 2. Buka Media Library
// 3. Klik video yang sudah diupload
// 4. Copy "Public ID" (contoh: "movies/stranger-things" atau "samples/sea-turtle")

export const videos = {
  1: {
    id: 1,
    title: "Stranger Things",
    publicId: "Laki_sejati_tidak_akan_terpengaruh_oleh_godaan_......_fyp_fypシ゚シ_fypageシ゚_viral_viralreels_fcd5we",
    description: "Ketika seorang anak laki-laki menghilang, kota kecil mengungkap misteri yang melibatkan eksperimen rahasia, kekuatan supernatural yang menakutkan, dan satu gadis aneh.",
    year: "2016",
    rating: "16+",
    duration: "4 Season",
    genre: "Sci-Fi, Horror, Drama"
  },
  2: {
    id: 2,
    title: "Breaking Bad",
    publicId: "samples/sea-turtle", // GANTI dengan Public ID Anda!
    description: "Seorang guru kimia SMA yang didiagnosis kanker paru-paru mulai memproduksi dan menjual methamphetamine untuk mengamankan masa depan keluarganya.",
    year: "2008",
    rating: "18+",
    duration: "5 Season",
    genre: "Crime, Drama, Thriller"
  },
  3: {
    id: 3,
    title: "Dark",
    publicId: "samples/sea-turtle", // GANTI dengan Public ID Anda!
    description: "Sebuah keluarga di kota Jerman kecil mengungkap misteri yang melintasi empat generasi, terkait dengan anak-anak yang hilang dan konspirasi gelap.",
    year: "2017",
    rating: "16+",
    duration: "3 Season",
    genre: "Sci-Fi, Mystery, Thriller"
  },
  4: {
    id: 4,
    title: "Money Heist",
    publicId: "samples/sea-turtle", // GANTI dengan Public ID Anda!
    description: "Delapan pencuri mengambil sandera dan mengunci diri di Royal Mint of Spain saat dalang kriminal memanipulasi polisi untuk menjalankan rencananya.",
    year: "2017",
    rating: "16+",
    duration: "5 Season",
    genre: "Crime, Drama, Mystery"
  },
  5: {
    id: 5,
    title: "The Crown",
    publicId: "samples/sea-turtle", // GANTI dengan Public ID Anda!
    description: "Drama sejarah tentang kehidupan Ratu Elizabeth II dan peristiwa politik yang membentuk paruh kedua abad ke-20.",
    year: "2016",
    rating: "13+",
    duration: "6 Season",
    genre: "Biography, Drama, History"
  }
};

// Movies untuk setiap kategori
export const movieCategories = {
  trending: [
    {
      id: 1,
      title: "Stranger Things",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 2,
      title: "Breaking Bad",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 3,
      title: "Dark",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 4,
      title: "Money Heist",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 5,
      title: "The Crown",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 7,
      title: "Squid Game",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 8,
      title: "Peaky Blinders",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 9,
      title: "Squid Game",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    },
    {
      id: 10,
      title: "Peaky Blinders",
      publicId: "samples/sea-turtle", // GANTI!
      thumbnail: "/images/poster3.jpg"
    }
  ],
};

// Banner featured movie
export const featuredMovie = {
  id: 1,
  title: "Stranger Things",
  publicId: "samples/sea-turtle", // GANTI!
  description: "Ketika seorang anak laki-laki menghilang, kota kecil mengungkap misteri yang melibatkan eksperimen rahasia, kekuatan supernatural yang menakutkan, dan satu gadis aneh.",
  backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200",
  rating: "16+",
  year: "2016",
  duration: "4 Season"
};

export default videos;

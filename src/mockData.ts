import { Product, SellerStore, Voucher, Article, User, UserRole, AuditLog, Order, OrderStatus, Review, Question } from "./types";

// Initial list of Indonesian UMKM Seller Stores
export const INITIAL_STORES: SellerStore[] = [
  {
    id: "store-1",
    name: "Kopi Kerinci Sejahtera",
    logoUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1000&auto=format&fit=crop&q=80",
    isVerified: true,
    rating: 4.8,
    followers: 1240,
    address: "Jl. Raya Kayu Aro No. 45, Kerinci, Jambi",
    operationalHours: "08:00 - 17:00 WIB",
    about: "Koperasi petani kopi lereng gunung Kerinci yang memproduksi biji kopi Arabika pilihan bersertifikat organik.",
  },
  {
    id: "store-2",
    name: "Batik Canting Mas",
    logoUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=1000&auto=format&fit=crop&q=80",
    isVerified: true,
    rating: 4.9,
    followers: 3500,
    address: "Kampung Batik Laweyan Gang VII/12, Surakarta, Jawa Tengah",
    operationalHours: "09:00 - 20:00 WIB",
    about: "Menghadirkan batik tulis dan cap premium berciri khas Solo yang dibuat tradisional dengan pewarna alami.",
  },
  {
    id: "store-3",
    name: "Cemilan Khas Pasundan",
    logoUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=1000&auto=format&fit=crop&q=80",
    isVerified: false,
    rating: 4.6,
    followers: 850,
    address: "Kecamatan Lembang, Bandung Barat, Jawa Barat",
    operationalHours: "07:00 - 21:00 WIB",
    about: "Produsen snack tradisional Jawa Barat mulai dari keripik tempe, seblak instan, hingga sale pisang madu.",
  },
  {
    id: "store-4",
    name: "Anyaman Bambu Lestari",
    logoUrl: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=150&auto=format&fit=crop&q=60",
    coverUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=1000&auto=format&fit=crop&q=80",
    isVerified: true,
    rating: 4.7,
    followers: 1800,
    address: "Desa Gintangan, Banyuwangi, Jawa Timur",
    operationalHours: "08:00 - 18:00 WIB",
    about: "Seni anyaman bambu ekologis yang disulap menjadi peralatan rumah tangga bernilai estetika tinggi.",
  }
];

// Initial list of high-fidelity products
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Kopi Arabika Kerinci Honey Process 250g",
    storeId: "store-1",
    storeName: "Kopi Kerinci Sejahtera",
    category: "Makanan",
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=80"
    ],
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-coffee-beans-falling-from-a-scoop-40071-large.mp4",
    rating: 4.8,
    salesCount: 350,
    originalPrice: 95000,
    discountPercent: 15,
    discountedPrice: 80750,
    stock: 45,
    variations: ["Biji Utuh (Whole Beans)", "Giling Halus", "Giling Kasar"],
    description: "Nikmati cita rasa buah eksotis dengan keasaman seimbang khas Kopi Arabika Gunung Kerinci. Diproses secara Honey Process untuk memaksimalkan rasa manis karamel alami yang memikat.",
    specifications: {
      "Origin": "Kayu Aro, Kerinci, Jambi (1600 mdpl)",
      "Varietas": "Sigararutang, Andungsari",
      "Roast Level": "Medium Roast",
      "Notes": "Red Apple, Sweet Honey, Caramel Finish",
      "Berat Bersih": "250 gram"
    },
    weight: 270,
    isFreeShipping: true,
    isOfficial: true,
    isUmkm: true,
    keywords: ["kopi arabika", "kopi kerinci", "honey process", "kopi lokal", "umkm kopi"]
  },
  {
    id: "prod-2",
    name: "Kemeja Batik Tulis Sutra Parang Kusumo",
    storeId: "store-2",
    storeName: "Batik Canting Mas",
    category: "Fashion",
    imageUrl: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.9,
    salesCount: 48,
    originalPrice: 1200000,
    discountPercent: 10,
    discountedPrice: 1080000,
    stock: 5,
    variations: ["Size M", "Size L", "Size XL"],
    description: "Karya seni batik tulis autentik di atas kain sutra ATBM premium. Mengusung motif klasik Parang Kusumo yang melambangkan kekuasaan, kewibawaan, dan kesucian perjuangan.",
    specifications: {
      "Bahan": "Sutra ATBM (Alat Tenun Bukan Mesin)",
      "Proses": "Batik Tulis Tangan 100% Malam Dingin",
      "Furing": "Silk Furing Premium",
      "Perawatan": "Dry Clean / Cuci Tangan dengan Lerak",
      "Kandungan": "Serat Alami Sutera"
    },
    weight: 400,
    isFreeShipping: true,
    isOfficial: true,
    isUmkm: true,
    keywords: ["batik tulis", "sutra", "parang kusumo", "batik solo", "fashion premium", "batik sutra"]
  },
  {
    id: "prod-3",
    name: "Tempe Crispy Organik Rasa Keju Lemongrass 150g",
    storeId: "store-3",
    storeName: "Cemilan Khas Pasundan",
    category: "Makanan",
    imageUrl: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.7,
    salesCount: 1240,
    originalPrice: 25000,
    discountPercent: 20,
    discountedPrice: 20000,
    stock: 120,
    variations: ["Original Crispy", "Keju Lemongrass", "Pedas Daun Jeruk"],
    description: "Camilan keripik tempe super renyah bebas MSG yang dibuat dari kedelai organik non-GMO pilihan. Menggunakan bumbu rempah alami daun serai dan taburan keju cheddar asli.",
    specifications: {
      "Bahan": "Tempe Organik, Minyak Kelapa, Bumbu Rempah",
      "Sertifikasi": "P-IRT & Halal MUI",
      "Ketahanan": "6 Bulan",
      "Keunggulan": "Bebas Gluten, Tanpa Pengawet, Rendah Kolesterol"
    },
    weight: 170,
    isFreeShipping: false,
    isOfficial: false,
    isUmkm: true,
    keywords: ["tempe crispy", "snack tempe", "keripik tempe", "cemilan sehat", "cemilan bandung"]
  },
  {
    id: "prod-4",
    name: "Tas Anyaman Bambu Jinjing Etnik Serbaguna",
    storeId: "store-4",
    storeName: "Anyaman Bambu Lestari",
    category: "Kerajinan",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.6,
    salesCount: 110,
    originalPrice: 185000,
    discountPercent: 10,
    discountedPrice: 166500,
    stock: 25,
    variations: ["Natural Cokelat", "Etnik Hitam Merah", "Pastel Tosca"],
    description: "Tas jinjing elegan bermotif anyaman tradisional Banyuwangi. Dibuat dengan serat bambu halus kualitas ekspor yang tahan air dan dilengkapi tali kulit imitasi kokoh.",
    specifications: {
      "Bahan Utama": "Serat Bambu Halus Pilihan",
      "Tali": "PU Leather Grade A",
      "Dimensi": "32cm x 15cm x 24cm",
      "Finishing": "Anti Jamur & Melamine Vernis"
    },
    weight: 600,
    isFreeShipping: true,
    isOfficial: false,
    isUmkm: true,
    keywords: ["tas anyaman", "anyaman bambu", "kerajinan bambu", "tas etnik", "fashion lokal"]
  },
  {
    id: "prod-5",
    name: "Madu Hutan Sumbawa Murni Organik 500ml",
    storeId: "store-1",
    storeName: "Kopi Kerinci Sejahtera",
    category: "Kesehatan",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.8,
    salesCount: 88,
    originalPrice: 150000,
    discountPercent: 0,
    discountedPrice: 150000,
    stock: 30,
    variations: ["Raw Honey 500ml"],
    description: "Madu mentah alami yang dipanen langsung dari sarang lebah hutan Apis Dorsata di hutan belantara Sumbawa. Tanpa proses pemanasan maupun campuran air/gula.",
    specifications: {
      "Jenis Lebah": "Apis Dorsata (Lebah Liar)",
      "Asal": "Hutan Sumbawa, NTB",
      "Manfaat": "Meningkatkan imun tubuh, antioksidan tinggi",
      "Kemasan": "Botol kaca food grade tebal"
    },
    weight: 750,
    isFreeShipping: false,
    isOfficial: false,
    isUmkm: true,
    keywords: ["madu sumbawa", "madu hutan", "madu murni", "kesehatan", "raw honey"]
  },
  {
    id: "prod-6",
    name: "Sajadah Travel Lipat Ringan Water-Resistant",
    storeId: "store-2",
    storeName: "Batik Canting Mas",
    category: "Rumah Tangga",
    imageUrl: "https://images.unsplash.com/photo-1609137144813-911874b41315?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1609137144813-911874b41315?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.9,
    salesCount: 1500,
    originalPrice: 75000,
    discountPercent: 30,
    discountedPrice: 52500,
    stock: 500,
    variations: ["Motif Parang Biru", "Motif Kawung Hijau", "Motif Megamendung"],
    description: "Sajadah saku praktis yang mudah dibersihkan dan anti air. Sangat tipis dan ringan untuk dibawa bepergian, berhiaskan motif batik nusantara eksklusif nan indah.",
    specifications: {
      "Bahan": "Polyester Taslan Water-Resistant",
      "Ukuran Bentang": "100cm x 60cm",
      "Ukuran Lipat": "15cm x 9cm (dilengkapi pouch)",
      "Cetak": "Eco-friendly Sublimation Ink"
    },
    weight: 120,
    isFreeShipping: true,
    isOfficial: true,
    isUmkm: true,
    keywords: ["sajadah travel", "sajadah lipat", "batik sajadah", "peralatan sholat", "travel kit"]
  },
  {
    id: "prod-7",
    name: "E-Book Panduan Ekspor Produk UMKM Indonesia",
    storeId: "store-4",
    storeName: "PT Fas Technology Solutions",
    category: "Digital Product",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=80",
    galleryUrls: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=80"
    ],
    rating: 4.9,
    salesCount: 890,
    originalPrice: 199000,
    discountPercent: 50,
    discountedPrice: 99500,
    stock: 9999,
    variations: ["PDF Version", "EPUB Version"],
    description: "Karya tulis ahli PT Fas Technology Solutions. Panduan komprehensif mengurus perizinan ekspor, mencari pembeli luar negeri, hingga pengapalan barang bagi UMKM Indonesia.",
    specifications: {
      "Format": "E-Book PDF / EPUB",
      "Jumlah Halaman": "240 Halaman",
      "Bahasa": "Indonesia",
      "Penerbit": "PT Fas Technology Solutions Press",
      "Update Terakhir": "Juni 2026"
    },
    weight: 0,
    isFreeShipping: true,
    isOfficial: true,
    isUmkm: false,
    keywords: ["ebook ekspor", "panduan umkm", "ekspor produk", "digital book", "bisnis global"]
  }
];

// Initial coupons and vouchers
export const INITIAL_VOUCHERS: Voucher[] = [
  {
    code: "FASUMKMGO",
    discountValue: 25000,
    type: "fixed",
    minPurchase: 100000,
    description: "Potongan Rp25.000 spesial dukungan UMKM Go Digital dari PT Fas Technology Solutions.",
    isMarketplace: true,
  },
  {
    code: "ONGKIRUMKM",
    discountValue: 20000,
    type: "free_shipping",
    minPurchase: 50000,
    description: "Bebas Ongkir hingga Rp20.000 untuk pengiriman menggunakan J&T, JNE, atau SiCepat.",
    isMarketplace: true,
  },
  {
    code: "KOPIHEBAT",
    discountValue: 10,
    type: "percent",
    minPurchase: 75000,
    description: "Diskon 10% khusus pembelian produk Kopi Kerinci Sejahtera.",
    isMarketplace: false,
    storeId: "store-1"
  },
  {
    code: "BATIKLUX",
    discountValue: 100000,
    type: "fixed",
    minPurchase: 500000,
    description: "Potongan Rp100.000 khusus koleksi Batik Tulis Sutra premium.",
    isMarketplace: false,
    storeId: "store-2"
  }
];

export const vouchers = INITIAL_VOUCHERS;

// High-fidelity Blog posts / articles for SEO and CMS
export const INITIAL_ARTICLES: Article[] = [
  {
    id: "art-1",
    title: "5 Langkah Jitu UMKM Lokal Tembus Pasar Ekspor Global",
    slug: "5-langkah-jitu-umkm-tembus-ekspor-global",
    category: "Bisnis",
    summary: "Pasar internasional bukan lagi impian. Cari tahu bagaimana standarisasi produk dan digitalisasi membantu produk kerajinan serta kopi Indonesia melanglang buana.",
    content: `<p>Membawa produk Usaha Mikro, Kecil, dan Menengah (UMKM) ke pasar internasional kini jauh lebih mudah berkat teknologi digital. PT Fas Technology Solutions berkomitmen untuk meruntuhkan batasan geografis tersebut melalui FasStore.</p>
<h4>1. Sertifikasi dan Standarisasi Produk</h4>
<p>Sebelum memasarkan produk Anda ke luar negeri, pastikan kualitasnya konsisten. Produk makanan memerlukan sertifikasi HACCP atau FDA, sementara produk tekstil memerlukan uji bebas bahan kimia berbahaya.</p>
<h4>2. Kemasan yang Menarik & Aman</h4>
<p>Kemasan bukan sekadar pelindung, melainkan representasi pertama brand Anda. Gunakan kemasan ramah lingkungan yang mencantumkan bahasa Inggris dan info nutrisi atau material secara detail.</p>
<h4>3. Memanfaatkan Marketplace Ekspor Terpercaya</h4>
<p>Platform seperti FasStore menyediakan kanal penjualan modern dengan opsi pembayaran multi-currency yang aman, membantu UMKM terhubung dengan agen buyer internasional.</p>`,
    imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
    author: "Tim Riset PT Fas Tech",
    date: "12 Juli 2026",
    readTime: "5 min baca"
  },
  {
    id: "art-2",
    title: "Panduan Lengkap Copywriting untuk Menjual Produk di TikTok Shop & Shopee",
    slug: "panduan-copywriting-tiktok-shop-shopee",
    category: "Digital Marketing",
    summary: "Kata-kata adalah senjata rahasia penjualan Anda. Pelajari formula penulisan deskripsi produk menggunakan bantuan teknologi AI FasStore agar jualan laris manis.",
    content: `<p>Di era digital yang serba cepat, perhatian pembeli sangatlah singkat. Dalam waktu kurang dari 3 detik, mereka akan memutuskan apakah akan melanjutkan membaca atau berpindah ke produk lain.</p>
<h4>Formula AIDA untuk Produk UMKM:</h4>
<ul>
  <li><strong>Attention (Perhatian):</strong> Tulis kalimat pembuka yang mengejutkan atau memberikan solusi atas masalah mereka. Contoh: "Lelah dengan sajadah bepergian yang berat dan gampang berjamur?"</li>
  <li><strong>Interest (Ketertarikan):</strong> Jelaskan keunggulan unik produk Anda. Sajikan dengan bullet points agar mudah dibaca.</li>
  <li><strong>Desire (Keinginan):</strong> Bangkitkan hasrat membeli dengan menceritakan nilai emosional produk, seperti mendukung mata pencaharian pengrajin lokal Indonesia.</li>
  <li><strong>Action (Aksi/CTA):</strong> Dorong checkout instan dengan iming-iming gratis ongkir terbatas.</li>
</ul>`,
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
    author: "Budi Santoso",
    date: "15 Juli 2026",
    readTime: "4 min baca"
  },
  {
    id: "art-3",
    title: "Bagaimana PT Fas Technology Solutions Mendukung Ekosistem Digital Indonesia",
    slug: "bagaimana-pt-fas-tech-mendukung-digital-indonesia",
    category: "Teknologi",
    summary: "Sejarah, misi sosial, dan inovasi arsitektur cloud FasStore dalam menyederhanakan transaksi pembayaran, logistik pintar, dan sistem rekomendasi berbasis AI.",
    content: `<p>Sebagai perusahaan teknologi enterprise nasional, PT Fas Technology Solutions percaya bahwa tulang punggung ekonomi Indonesia terletak pada kekuatan para pelaku UMKM. Inilah mengapa FasStore dilahirkan.</p>
<p>Dengan mengintegrasikan sistem gerbang pembayaran otomatis seperti Midtrans dan Xendit, serta kurir instan seperti Biteship dan RajaOngkir, FasStore menghilangkan seluruh hambatan teknis yang selama ini menakuti pelaku usaha mikro.</p>
<p>Layanan rekomendasi AI buatan kami membantu mempertemukan produk-produk khas nusantara yang bernilai seni tinggi secara presisi dengan audiens yang tepat di seluruh penjuru tanah air.</p>`,
    imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=80",
    author: "Direktur PT Fas Tech",
    date: "16 Juli 2026",
    readTime: "6 min baca"
  }
];

// Initial pre-configured users
export const INITIAL_USER: User = {
  id: "user-buyer",
  name: "Farhan Syah",
  email: "buyer@fasstore.com",
  role: UserRole.BUYER,
  avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=60",
  balance: 2500000,
  points: 1500,
  coins: 850
};

// Simulated Audit Log Ledger (Enterprise Standard)
export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: "log-1",
    userEmail: "system@fasstore.com",
    action: "SYSTEM_INITIALIZATION",
    details: "Marketplace FasStore v1.0.0 successfully bootstrapped on PT Fas Tech Solutions infrastructure.",
    timestamp: "2026-07-17T00:01:00-07:00"
  },
  {
    id: "log-2",
    userEmail: "admin@fasstore.com",
    action: "VERIFY_MERCHANT",
    details: "Verified seller status approved for 'Kopi Kerinci Sejahtera' and 'Batik Canting Mas'.",
    timestamp: "2026-07-17T00:15:30-07:00"
  }
];

// LocalStorage helpers to simulate a persistent db in standard AI Studio SPA context
export function loadFromStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === "undefined") return defaultValue;
  try {
    const data = localStorage.getItem(`fasstore_${key}`);
    return data ? JSON.parse(data) : defaultValue;
  } catch (e) {
    console.error("Error loading from localStorage", e);
    return defaultValue;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`fasstore_${key}`, JSON.stringify(value));
  } catch (e) {
    console.error("Error saving to localStorage", e);
  }
}
export function getProductReviews(productId: string): Review[] {
  // Mock structured reviews for products
  return [
    {
      id: "rev-1",
      buyerName: "Andi Wijaya",
      buyerAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&auto=format&fit=crop&q=60",
      rating: 5,
      date: "14 Juli 2026",
      comment: `Luar biasa, produk sangat berkualitas dan asli buatan lokal! Saya bangga menggunakan ini. PT Fas Technology Solutions hebat layanannya!`,
      productVariation: "Original / Standard",
      likes: 12
    },
    {
      id: "rev-2",
      buyerName: "Siti Rahma",
      buyerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60",
      rating: 4,
      date: "15 Juli 2026",
      comment: "Bagus sekali, pengemasan tebal dan aman, pengiriman sangat cepat dengan sicepat. Recommended seller!",
      productVariation: "Natural Premium",
      likes: 3
    }
  ];
}

export function getProductQuestions(productId: string): Question[] {
  return [
    {
      id: "q-1",
      buyerName: "Dedi Kurniawan",
      question: "Apakah produk ini ready stok dan bisa dikirim ke seluruh wilayah Indonesia Timur?",
      date: "16 Juli 2026",
      answer: "Tentu ready Kak! Kami mengirim ke seluruh Indonesia menggunakan J&T, JNE, dan POS Indonesia, serta didukung gratis ongkir FasStore.",
      answerDate: "16 Juli 2026"
    }
  ];
}

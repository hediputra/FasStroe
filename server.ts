import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import KiriminAja, { KAEnv } from "kiriminaja";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely and gracefully
let ai: GoogleGenAI | null = null;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (GEMINI_API_KEY && GEMINI_API_KEY !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini SDK successfully initialized.");
  } catch (error) {
    console.error("Error initializing Gemini SDK:", error);
  }
} else {
  console.log("Gemini API key is not set or using placeholder. Running in rich AI mockup fallback mode.");
}

// Initialize KiriminAja safely and gracefully
const KIRIMINAJA_API_KEY = process.env.KIRIMINAJA_API_KEY;
let isKiriminAjaLive = false;

if (KIRIMINAJA_API_KEY && KIRIMINAJA_API_KEY !== "") {
  try {
    KiriminAja.init({
      env: KAEnv.SANDBOX,
      apiKey: KIRIMINAJA_API_KEY,
    });
    isKiriminAjaLive = true;
    console.log("KiriminAja SDK successfully initialized.");
  } catch (error) {
    console.error("Error initializing KiriminAja SDK:", error);
  }
} else {
  console.log("KiriminAja API key is not set. Running in rich Sandbox mockup / fallback mode.");
}

// 1. AI Product Description Generator
app.post("/api/gemini/generate-description", async (req, res) => {
  const { productName, category, targetVibe } = req.body;
  if (!productName) {
    return res.status(400).json({ error: "Product name is required" });
  }

  const prompt = `Anda adalah asisten pemasaran digital profesional untuk PT Fas Technology Solutions. 
Tulis deskripsi produk yang sangat menarik, profesional, persuasif, ramah SEO, dan lengkap untuk produk berikut:
Nama Produk: ${productName}
Kategori: ${category || "Umum"}
Gaya Bahasa: ${targetVibe || "Modern, Menarik, Profesional"}

Deskripsi harus mencakup:
1. Pembuka yang memikat pelanggan.
2. Manfaat utama dan keunikan produk (dukung produk UMKM lokal!).
3. Spesifikasi detail (buat yang masuk akal berdasarkan nama produk).
4. Ajakan bertindak (CTA) untuk segera membeli.
Format output dalam bahasa Indonesia yang elegan dan terstruktur (gunakan paragraf dan bullet points).`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      return res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini description error:", err);
      return res.json({
        text: mockDescriptionGenerator(productName, category, targetVibe),
        note: `Fallback active. (Gemini API error: ${err.message || err})`,
      });
    }
  } else {
    return res.json({
      text: mockDescriptionGenerator(productName, category, targetVibe),
      note: "Running in mock mode. Set GEMINI_API_KEY in AI Studio Settings for live AI generations.",
    });
  }
});

// 2. AI Keyword & Tag Generator
app.post("/api/gemini/keywords", async (req, res) => {
  const { productName, category } = req.body;
  if (!productName) {
    return res.status(400).json({ error: "Product name is required" });
  }

  const prompt = `Berikan daftar 8 keyword/tag SEO yang paling relevan untuk produk UMKM Indonesia berikut:
Nama Produk: ${productName}
Kategori: ${category}

Kembalikan output HANYA berupa objek JSON dengan format:
{
  "keywords": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8"],
  "seoTitle": "Rekomendasi Judul SEO Menarik",
  "metaDescription": "Rekomendasi meta description 150 karakter."
}`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
      const data = JSON.parse(response.text || "{}");
      return res.json(data);
    } catch (err: any) {
      console.error("Gemini keywords error:", err);
      return res.json(mockKeywordsGenerator(productName, category));
    }
  } else {
    return res.json(mockKeywordsGenerator(productName, category));
  }
});

// 3. AI Translate (Indonesian <-> English)
app.post("/api/gemini/translate", async (req, res) => {
  const { text, targetLang } = req.body;
  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  const langName = targetLang === "en" ? "English" : "Indonesian";
  const prompt = `Translate the following text professionally to ${langName}. Preserve HTML tags, formatting, and paragraphs.
Text to translate:
${text}`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      return res.json({ translatedText: response.text });
    } catch (err: any) {
      console.error("Gemini translate error:", err);
      return res.json({
        translatedText: `[Translated to ${langName}] ${text}`,
        note: "Fallback active due to API error.",
      });
    }
  } else {
    return res.json({
      translatedText: `[Terjemahan Simulasi ke ${langName}] ${text}`,
    });
  }
});

// 4. AI Smart Live Chat Assistant (Interaksi Pembeli-Penjual)
app.post("/api/gemini/chat-reply", async (req, res) => {
  const { message, storeName, productName, price, buyerName } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const prompt = `Anda adalah asisten otomatis AI atau pemilik toko online bernama "${storeName || "FasStore UMKM"}".
Nama pembeli: ${buyerName || "Pelanggan"}
Produk yang sedang ditanyakan: ${productName || "Produk Pilihan"} (Harga: Rp${price || "Hubungi Kami"})

Jawablah pertanyaan dari pembeli ini dengan sopan, ramah, persuasif, informatif, khas pedagang Indonesia yang ramah, dan ringkas (maksimal 2-3 kalimat). Berikan dukungan maksimal dan pastikan mereka merasa dihargai. Tawarkan diskon atau bonus kecil (misalnya gratis ongkir atau voucher) jika relevan untuk memikat mereka agar segera checkout.

Pesan pembeli: "${message}"`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      return res.json({ reply: response.text });
    } catch (err: any) {
      console.error("Gemini chat error:", err);
      return res.json({
        reply: mockChatReply(message, storeName, productName, buyerName),
        note: "Fallback active due to API error.",
      });
    }
  } else {
    return res.json({
      reply: mockChatReply(message, storeName, productName, buyerName),
    });
  }
});

// 5. AI Recommendations
app.post("/api/gemini/recommend", async (req, res) => {
  const { userSearch, viewHistory, currentCategory } = req.body;
  
  const prompt = `Anda adalah mesin rekomendasi AI enterprise dari PT Fas Technology Solutions untuk FasStore.
Berdasarkan parameter berikut:
- Riwayat Pencarian Pengguna: "${userSearch || "Kosong"}"
- Riwayat Produk yang Dilihat: "${JSON.stringify(viewHistory || [])}"
- Kategori Saat Ini: "${currentCategory || "Populer"}"

Berikan ringkasan rekomendasi dalam 2 kalimat menarik tentang jenis produk lokal UMKM yang harus dipromosikan kepada pengguna ini agar mereka tertarik membeli, beserta 3 hashtag menarik.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });
      return res.json({ recommendation: response.text });
    } catch (err) {
      return res.json({
        recommendation: "Berdasarkan aktivitas Anda, kami merekomendasikan produk kerajinan bambu premium dan kuliner khas nusantara yang sedang trending hari ini. #UMKMPilihan #FasStoreLokal #ProdukIndo",
      });
    }
  } else {
    return res.json({
      recommendation: "Berdasarkan minat Anda pada produk lokal, kami menyarankan Anda melirik kuliner daerah autentik serta fashion batik premium yang ramah lingkungan. #BanggaBuatanIndonesia #FasStoreRekomendasi #UMKMGoDigital",
    });
  }
});

// Fallback generator functions for robust offline development
function mockDescriptionGenerator(name: string, cat: string, vibe: string) {
  return `### **Deskripsi Produk Premium: ${name}**

Selamat datang di FasStore! Kami dengan bangga mempersembahkan **${name}**, produk unggulan UMKM binaan **PT Fas Technology Solutions** yang dibuat dengan penuh ketelitian dan kasih sayang oleh pengrajin lokal Indonesia.

Mengapa memilih produk ini?
* **Kualitas Autentik Nusantara**: Diproduksi menggunakan bahan baku lokal pilihan berkualitas tinggi yang tahan lama dan ramah lingkungan.
* **Mendukung UMKM Go Digital**: Setiap pembelian produk ini berkontribusi langsung pada kesejahteraan ekonomi keluarga pelaku usaha mikro dan kecil di Indonesia.
* **Desain Modern & Fungsional**: Menggabungkan unsur estetika tradisional Indonesia dengan kepraktisan modern masa kini.

**Spesifikasi Detail:**
* Kategori: ${cat || "Produk Unggulan UMKM"}
* Kondisi: Baru (100% Original)
* Keunikan: Dibuat langsung secara higienis/handmade dengan standar kualitas FasStore Verified Seller.
* Vibe Produk: Cocok untuk gaya hidup yang ${vibe || "modern, praktis, dan berkelas"}.

*Dapatkan penawaran harga terbaik dan gratis ongkir khusus hari ini hanya di FasStore! Segera masukkan ke keranjang dan lakukan pembayaran aman melalui payment gateway terintegrasi kami.*`;
}

function mockKeywordsGenerator(name: string, cat: string) {
  const cleanName = name.toLowerCase().replace(/[^a-z0-9]/g, " ");
  const terms = cleanName.split(" ").filter((t) => t.length > 2);
  const keywords = [
    cat ? cat.toLowerCase() : "umkm",
    "produk lokal",
    "bangga buatan indonesia",
    "fasstore",
    "umkm go digital",
    ...terms.slice(0, 3),
  ];
  return {
    keywords: Array.from(new Set(keywords)).slice(0, 8),
    seoTitle: `Beli ${name} Original Murah & Berkualitas - FasStore`,
    metaDescription: `Temukan ${name} terbaik dari UMKM Indonesia pilihan hanya di FasStore. Pembayaran aman, pengiriman cepat, dukung produk lokal Go Digital sekarang!`,
  };
}

function mockChatReply(message: string, store: string, product: string, buyer: string) {
  const msg = message.toLowerCase();
  const storeName = store || "FasStore Seller";
  const prodName = product || "produk kami";
  if (msg.includes("ready") || msg.includes("stok") || msg.includes("ada")) {
    return `Halo Kak ${buyer || "Pelanggan"}, stok untuk ${prodName} ready siap kirim ya! Silakan langsung diorder sebelum kehabisan voucher cashback spesial toko kami hari ini! 😊`;
  }
  if (msg.includes("kirim") || msg.includes("kapan") || msg.includes("ongkir")) {
    return `Halo Kak! Untuk pengiriman ${prodName}, kami bekerjasama dengan J&T, JNE, dan SiCepat dengan promo Gratis Ongkir FasStore. Pesanan sebelum jam 16:00 akan dikirim di hari yang sama ya Kak!`;
  }
  if (msg.includes("diskon") || msg.includes("kurang") || msg.includes("murah")) {
    return `Halo Kak! Harga ${prodName} sudah harga UMKM terbaik lho. Tapi khusus Kakak, kami ada voucher diskon 5% tambahan di halaman toko yang bisa diklaim sekarang. Jangan sampai terlewat ya!`;
  }
  return `Halo Kak ${buyer || "Pelanggan"}! Terima kasih telah menghubungi ${storeName}. Ada yang bisa kami bantu mengenai ${prodName} terbaik ini? Produk kami dijamin 100% original UMKM lokal berkualitas premium.`;
}

// ---------------- KIRIMINAJA API INTEGRATION ENDPOINTS ----------------

// 1. Search address / district via KiriminAja coverageArea API
app.get("/api/kiriminaja/search-address", async (req, res) => {
  const query = (req.query.q as string || "").trim();
  if (!query) {
    return res.json([]);
  }

  // Indonesian Mock Address List (Fallback)
  const mockupAddresses = [
    { id: 501, text: "Sleman, D.I. Yogyakarta" },
    { id: 419, text: "Jakarta Selatan, DKI Jakarta" },
    { id: 151, text: "Bandung, Jawa Barat" },
    { id: 444, text: "Surabaya, Jawa Timur" },
    { id: 211, text: "Medan, Sumatera Utara" },
    { id: 350, text: "Makassar, Sulawesi Selatan" },
    { id: 191, text: "Semarang, Jawa Tengah" },
    { id: 114, text: "Denpasar, Bali" },
    { id: 502, text: "Yogyakarta, D.I. Yogyakarta" },
    { id: 455, text: "Tangerang, Banten" },
    { id: 154, text: "Bekasi, Jawa Barat" }
  ];

  if (isKiriminAjaLive) {
    try {
      // Call KiriminAja districtsByName API
      const response = await KiriminAja.coverageArea.districtsByName(query);
      if (response && response.status === "success" && response.data) {
        return res.json(response.data.map((item: any) => ({
          id: item.id,
          text: item.text,
        })));
      }
    } catch (err: any) {
      console.error("KiriminAja address lookup error:", err);
    }
  }

  // Fallback to searching mockup list locally
  const filtered = mockupAddresses.filter(addr =>
    addr.text.toLowerCase().includes(query.toLowerCase())
  );
  return res.json(filtered);
});

// 2. Shipping price calculation via KiriminAja API
app.post("/api/kiriminaja/shipping-price", async (req, res) => {
  const { origin, destination, weight, itemValue, couriers } = req.body;
  
  if (!destination) {
    return res.status(400).json({ error: "Destination is required" });
  }

  const payload = {
    origin: Number(origin || 501), // default Sleman (PT Fas Tech base origin)
    destination: Number(destination),
    weight: Number(weight || 1000), // in grams
    item_value: Number(itemValue || 100000),
    insurance: 0,
    courier: couriers || ["jne", "jnt", "sicepat"],
  };

  if (isKiriminAjaLive) {
    try {
      const response = await KiriminAja.coverageArea.pricingExpress(payload);
      if (response && response.status === "success" && response.data) {
        return res.json({
          success: true,
          rates: response.data,
          source: "live_api"
        });
      }
    } catch (err: any) {
      console.error("KiriminAja pricing express error:", err);
    }
  }

  // High-fidelity fallback / simulator rate generator
  // Return realistic courier choices (J&T Express, JNE REG, SiCepat Gokil, Biteship Sameday)
  const distDiff = Math.abs(Number(payload.origin) - Number(destination)) || 10;
  const multiplier = 1 + (distDiff % 5) * 0.15; // varying rates
  const baseWeightKg = Math.ceil(payload.weight / 1000);

  const fallbackRates = [
    {
      courier: "J&T Express",
      service: "EZ",
      cost: Math.round(15000 * multiplier * baseWeightKg),
      etd: "2-3 Hari",
      description: "Reguler EZ"
    },
    {
      courier: "JNE REG",
      service: "REG",
      cost: Math.round(18000 * multiplier * baseWeightKg),
      etd: "1-2 Hari",
      description: "Layanan Reguler"
    },
    {
      courier: "SiCepat Gokil",
      service: "GOKIL",
      cost: Math.round(12000 * multiplier * baseWeightKg),
      etd: "4-6 Hari",
      description: "Kargo / Hemat"
    },
    {
      courier: "Biteship Sameday",
      service: "Sameday",
      cost: Math.round(35000 * multiplier * baseWeightKg),
      etd: "Hari Ini",
      description: "Sameday Instan"
    }
  ];

  return res.json({
    success: true,
    rates: fallbackRates,
    source: "simulator_fallback"
  });
});

// ---------------- SERVER BOOT & VITE MIDDLEWARE CONFIGURATION ----------------
async function startServer() {
  // Vite integration in development, serve static in production
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting development server with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production assets from dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully booted on http://localhost:${PORT}`);
  });
}

startServer();

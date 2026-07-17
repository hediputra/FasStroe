import React, { useState, useEffect } from "react";
import { 
  Sparkles, Zap, Utensils, Coffee, Shirt, Smartphone, Palette, Sprout, Fish, 
  Egg, Sofa, Sparkle, HeartPulse, Home, Pencil, Play, Code, Globe, 
  Handshake, Gift, BadgePercent, Award, MessageSquare, ArrowRight, BookOpen, Bot
} from "lucide-react";
import { Product, Voucher, Article } from "../types";
import ProductCard from "./ProductCard";
import Hero from "./Hero";

interface LandingPageProps {
  products: Product[];
  vouchers: Voucher[];
  articles: Article[];
  onAddToCart: (product: Product, variation: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlistIds: string[];
  onViewProduct: (product: Product) => void;
  onSelectCategory: (category: string) => void;
  onNavigateToView: (view: string) => void;
}

const CATEGORIES = [
  { name: "Makanan", icon: Utensils, color: "bg-orange-50 text-orange-600 border-orange-100" },
  { name: "Minuman", icon: Coffee, color: "bg-amber-50 text-amber-600 border-amber-100" },
  { name: "Fashion", icon: Shirt, color: "bg-blue-50 text-blue-600 border-blue-100" },
  { name: "Elektronik", icon: Smartphone, color: "bg-purple-50 text-purple-600 border-purple-100" },
  { name: "Kerajinan", icon: Palette, color: "bg-pink-50 text-pink-600 border-pink-100" },
  { name: "Pertanian", icon: Sprout, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
  { name: "Perikanan", icon: Fish, color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
  { name: "Peternakan", icon: Egg, color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
  { name: "Furniture", icon: Sofa, color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { name: "Kosmetik", icon: Sparkle, color: "bg-rose-50 text-rose-600 border-rose-100" },
  { name: "Kesehatan", icon: HeartPulse, color: "bg-teal-50 text-teal-600 border-teal-100" },
  { name: "Rumah Tangga", icon: Home, color: "bg-slate-50 text-slate-600 border-slate-100" },
  { name: "ATK", icon: Pencil, color: "bg-stone-50 text-stone-600 border-stone-100" },
  { name: "Digital Product", icon: Play, color: "bg-red-50 text-red-600 border-red-100" },
  { name: "Software", icon: Code, color: "bg-sky-50 text-sky-600 border-sky-100" },
  { name: "Website", icon: Globe, color: "bg-blue-50 text-blue-600 border-blue-100" },
  { name: "Jasa", icon: Handshake, color: "bg-lime-50 text-lime-600 border-lime-100" },
  { name: "Oleh-Oleh", icon: Gift, color: "bg-violet-50 text-violet-600 border-violet-100" },
];

export default function LandingPage({
  products,
  vouchers,
  articles,
  onAddToCart,
  onAddToWishlist,
  wishlistIds,
  onViewProduct,
  onSelectCategory,
  onNavigateToView,
}: LandingPageProps) {
  // Flash sale countdown timer state
  const [timeLeft, setTimeLeft] = useState({ hours: 3, minutes: 44, seconds: 12 });
  const [aiRecSummary, setAiRecSummary] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 3, minutes: 59, seconds: 59 }; // loop
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch AI Recommendations based on general category
  useEffect(() => {
    const fetchRecommendation = async () => {
      setLoadingAi(true);
      try {
        const response = await fetch("/api/gemini/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userSearch: "makanan kopi tradisional batik tulis",
            viewHistory: ["prod-1", "prod-2"],
            currentCategory: "UMKM Unggulan",
          }),
        });
        const data = await response.json();
        setAiRecSummary(data.recommendation);
      } catch (err) {
        console.error("Failed to load recommendation:", err);
      } finally {
        setLoadingAi(false);
      }
    };
    fetchRecommendation();
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, "0");

  return (
    <div className="space-y-16 pb-16 animate-fadeIn">
      {/* Hero Section */}
      <Hero 
        onStartShopping={() => onSelectCategory("")} 
        onJoinSeller={() => onNavigateToView("seller-dashboard")} 
        onSearch={() => onSelectCategory("")}
      />
      
      {/* 1. Category Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Telusuri Kategori Populer</h2>
            <p className="text-xs text-slate-500 font-medium">Bermacam-macam produk fisik dan layanan digital terbaik buatan UMKM lokal.</p>
          </div>
          <button 
            id="view-all-cats-btn"
            onClick={() => onSelectCategory("")} 
            className="text-xs font-bold text-primary hover:text-primary-hover flex items-center space-x-1"
          >
            <span>Semua Kategori</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4">
          {CATEGORIES.map((cat) => {
            const IconComp = cat.icon;
            return (
              <button
                id={`cat-btn-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center space-y-2.5 cursor-pointer hover:shadow-md hover:border-slate-300 transition duration-300 ${cat.color}`}
              >
                <div className="p-2 bg-white rounded-lg shadow-2xs">
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold tracking-tight text-slate-700 truncate w-full text-center">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Flash Sale Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative z-10">
          <div className="flex flex-wrap items-center gap-4 text-left">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md flex items-center gap-1 border border-white/20">
              <Zap className="w-6 h-6 text-amber-300 fill-current animate-bounce" />
              <span className="font-black tracking-wider uppercase text-sm">Flash Sale</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-rose-100">Berakhir Dalam :</span>
              <div className="flex space-x-1.5 text-xs font-bold">
                <span className="bg-slate-950/80 px-2.5 py-1.5 rounded-lg border border-slate-800/50">
                  {formatNumber(timeLeft.hours)}
                </span>
                <span className="py-1">:</span>
                <span className="bg-slate-950/80 px-2.5 py-1.5 rounded-lg border border-slate-800/50">
                  {formatNumber(timeLeft.minutes)}
                </span>
                <span className="py-1">:</span>
                <span className="bg-slate-950/80 px-2.5 py-1.5 rounded-lg border border-slate-800/50">
                  {formatNumber(timeLeft.seconds)}
                </span>
              </div>
            </div>
          </div>
          
          <button 
            id="view-flashsale-all-btn"
            onClick={() => onSelectCategory("")}
            className="px-5 py-2.5 bg-white text-rose-600 font-bold text-xs rounded-xl shadow-md hover:bg-slate-100 transition duration-300 flex items-center space-x-1 shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Lihat Semua Promo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Flash Sale Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {products.slice(0, 4).map((prod) => (
            <div key={prod.id} className="relative">
              <ProductCard
                product={prod}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                isWishlisted={wishlistIds.includes(prod.id)}
                onViewDetails={onViewProduct}
              />
              
              {/* Flash Sale Stock Progress Bar */}
              <div className="mt-2 bg-slate-900/40 p-2.5 rounded-xl border border-white/10 text-left">
                <div className="flex justify-between text-[10px] font-bold text-rose-100 mb-1">
                  <span>Tersedia: {prod.stock} Pcs</span>
                  <span>{Math.min(95, Math.max(15, prod.salesCount % 100))}% Terjual</span>
                </div>
                <div className="w-full bg-slate-950/50 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-yellow-400 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(95, Math.max(15, prod.salesCount % 100))}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. AI Smart Recommendations Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-lg border border-primary-light/10 text-left">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-light/15 border border-primary-light/20 rounded-full text-primary-light text-xs font-bold uppercase tracking-wider">
                <Bot className="w-4 h-4" />
                <span>Rekomendasi AI Enterprise</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-black">Asisten AI FasStore Menyambut Anda!</h2>
              
              {loadingAi ? (
                <div className="flex items-center space-x-2.5 py-2">
                  <div className="w-4 h-4 border-2 border-t-transparent border-primary-light rounded-full animate-spin"></div>
                  <span className="text-sm text-slate-300 animate-pulse">Menghitung matriks preferensi Anda...</span>
                </div>
              ) : (
                <p className="text-slate-200 text-sm leading-relaxed font-medium bg-slate-950/40 p-4 rounded-xl border border-slate-800">
                  {aiRecSummary}
                </p>
              )}
            </div>
            
            <button 
              id="refresh-ai-rec-btn"
              onClick={() => {
                setLoadingAi(true);
                setTimeout(() => setLoadingAi(false), 800);
              }}
              className="p-3 rounded-xl bg-primary-light/20 hover:bg-primary-light/30 text-blue-200 border border-primary-light/20 transition cursor-pointer shrink-0"
              title="Refresh Rekomendasi"
            >
              <Sparkles className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {products.filter(p => p.isOfficial || p.rating >= 4.8).slice(0, 4).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
                isWishlisted={wishlistIds.includes(prod.id)}
                onViewDetails={onViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Voucher & Discount Codes Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left mb-6">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Klaim Voucher Belanja Spesial</h2>
          <p className="text-xs text-slate-500 font-medium">Salin kode voucher belanja untuk menghemat ongkos kirim dan dapatkan diskon cashback langsung.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vouchers.map((vouch) => (
            <div 
              key={vouch.code}
              className="bg-white rounded-2xl border border-slate-100 shadow-xs p-5 relative overflow-hidden flex flex-col justify-between text-left hover:shadow-lg transition-shadow"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary-light/5 rounded-full blur-xl" />
              
              <div className="space-y-2">
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-primary-extralight text-primary text-[10px] font-black uppercase tracking-wider border border-primary-light/10">
                  <BadgePercent className="w-3.5 h-3.5" />
                  <span>{vouch.type === "free_shipping" ? "Bebas Ongkir" : vouch.type === "percent" ? `${vouch.discountValue}% OFF` : `Potongan Rp${vouch.discountValue.toLocaleString("id-ID")}`}</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">{vouch.code}</h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{vouch.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold">Min. Belanja: Rp{vouch.minPurchase.toLocaleString("id-ID")}</span>
                <button
                  id={`copy-voucher-btn-${vouch.code}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigator.clipboard.writeText(vouch.code);
                    const btn = e.currentTarget;
                    btn.textContent = "Copied!";
                    setTimeout(() => btn.textContent = "Salin Kode", 2000);
                  }}
                  className="px-3 py-1.5 bg-primary-extralight hover:bg-primary-light/20 text-primary font-black text-[10px] rounded-md transition"
                >
                  Salin Kode
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. General Product Catalog (Produk Pilihan Lainnya) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <div className="text-left">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">Rekomendasi Produk UMKM Lainnya</h2>
            <p className="text-xs text-slate-500 font-medium">Beli produk lokal autentik terbaik langsung dari tangan pengrajin kecil terpercaya.</p>
          </div>
          <button 
            id="view-all-products-btn"
            onClick={() => onSelectCategory("")}
            className="text-xs font-bold text-primary hover:text-primary-hover flex items-center space-x-1"
          >
            <span>Lihat Semua Produk</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onAddToCart={onAddToCart}
              onAddToWishlist={onAddToWishlist}
              isWishlisted={wishlistIds.includes(prod.id)}
              onViewDetails={onViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 6. Testimonial / Social Proof Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50/50 rounded-3xl p-8 border border-slate-100">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">Kisah Sukses UMKM Bersama FasStore</h2>
          <p className="text-xs text-slate-500 font-semibold mt-1">Kami mempermudah proses digitalisasi bagi jutaan UKM lokal di Indonesia.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-2xs space-y-3.5">
            <div className="flex items-center space-x-3">
              <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60" 
                alt="Agung Setiadi" 
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-sm text-slate-950">Agung Setiadi</h4>
                <p className="text-[10px] text-slate-400 font-medium">Pemilik Kopi Kerinci Sejahtera</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "Semenjak bergabung di FasStore, penjualan kopi arabika organik kami melesat hingga 250% dan berhasil menjangkau pembeli korporat di Jakarta. Terima kasih PT Fas Tech!"
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-2xs space-y-3.5">
            <div className="flex items-center space-x-3">
              <img 
                src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&auto=format&fit=crop&q=60" 
                alt="Ningsih Rahayu" 
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-sm text-slate-950">Ningsih Rahayu</h4>
                <p className="text-[10px] text-slate-400 font-medium">Pemilik Batik Canting Mas</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "Fasilitas AI Generator untuk menulis deskripsi produk sangat menghemat waktu! Saya tidak perlu pusing menulis spesifikasi, sistem PT Fas yang melakukannya secara instan."
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-2xs space-y-3.5">
            <div className="flex items-center space-x-3">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60" 
                alt="Dina Pertiwi" 
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-bold text-sm text-slate-950">Dina Pertiwi</h4>
                <p className="text-[10px] text-slate-400 font-medium">Pengrajin Anyaman Banyuwangi</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              "Sistem checkout dan pilihan kurir RajaOngkir serta SiCepat yang bekerjasama dengan FasStore memudahkan saya menghitung ongkir real-time ke pelanggan di luar pulau."
            </p>
          </div>
        </div>
      </section>

      {/* 7. CTA Join Seller Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 text-left relative overflow-hidden flex flex-col md:flex-row items-center justify-between border border-slate-800 gap-6 shadow-xl">
          <div className="space-y-3 max-w-xl relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black">Punya Bisnis UMKM? Saatnya Naik Kelas!</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Daun pisang, kopi lokal, kerajinan tangan, atau jamu tradisional. Segera digitalkan produk Anda di FasStore secara profesional, gratis biaya admin di 3 bulan pertama, didukung AI Pemasaran tercanggih!
            </p>
          </div>
          <button 
            id="cta-join-seller-btn"
            onClick={() => onNavigateToView("seller-dashboard")}
            className="px-6 py-3.5 bg-primary hover:bg-primary-hover text-white font-bold text-xs rounded-xl shadow-md transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            Mulai Jualan Gratis
          </button>
        </div>
      </section>

    </div>
  );
}

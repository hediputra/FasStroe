import React from "react";
import { ShoppingBag, Users, ChevronRight, Award, ShieldCheck, Heart } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onStartShopping: () => void;
  onJoinSeller: () => void;
  onSearch: (query: string) => void;
}

export default function Hero({ onStartShopping, onJoinSeller, onSearch }: HeroProps) {
  const [localSearch, setLocalSearch] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localSearch);
  };

  return (
    <div className="relative overflow-hidden bg-slate-950 text-white min-h-[580px] flex items-center pt-16">
      {/* Dynamic Background Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0b3d9115_1px,transparent_1px),linear-gradient(to_bottom,#0b3d9115_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-xs">
              <Award className="w-4 h-4" />
              <span>Dikelola oleh PT Fas Technology Solutions</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
              Belanja Produk Lokal, <br />
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                Dukung UMKM Indonesia
              </span> <br />
              Go Digital
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Marketplace modern yang dirancang untuk mendukung para pelaku usaha kecil di seluruh Indonesia. Jual dan beli produk lokal autentik dengan sistem teknologi kelas dunia yang mudah, aman, profesional, dan terpercaya.
            </p>

            {/* Quick Search */}
            <form onSubmit={handleSubmit} className="max-w-md">
              <div className="relative flex items-center">
                <input
                  id="hero-search-input"
                  type="text"
                  placeholder="Cari kopi aceh, batik solo, kerajinan anyaman..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="w-full px-5 py-3.5 pr-28 text-slate-950 text-sm font-medium bg-white rounded-xl border border-slate-200 focus:outline-hidden focus:ring-4 focus:ring-blue-500/20 shadow-lg"
                />
                <button
                  id="hero-search-btn"
                  type="submit"
                  className="absolute right-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition"
                >
                  Cari Produk
                </button>
              </div>
            </form>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="hero-shop-btn"
                onClick={onStartShopping}
                className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition flex items-center space-x-2 shadow-xl shadow-blue-900/30 group cursor-pointer"
              >
                <span>Belanja Sekarang</span>
                <ShoppingBag className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button
                id="hero-seller-btn"
                onClick={onJoinSeller}
                className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-100 hover:text-white font-bold text-sm rounded-xl border border-slate-700/80 transition flex items-center space-x-2 cursor-pointer"
              >
                <Users className="w-4 h-4 text-blue-400" />
                <span>Gabung Menjadi Seller</span>
              </button>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 max-w-lg">
              <div>
                <p className="text-xl sm:text-2xl font-black text-blue-400">10,000+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">UMKM Aktif</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-blue-400">150,000+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Produk Lokal</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-blue-400">4.9/5</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Kepuasan Pembeli</p>
              </div>
            </div>
          </div>

          {/* Right Visual Floating Cards Column */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px] h-[400px]">
              
              {/* Central Main Decorative Card */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/20 backdrop-blur-md shadow-2xl flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80" 
                  alt="Traditional Indonesian Crafts" 
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 backdrop-blur-xs text-left">
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full">UMKM Pilihan</span>
                  <h4 className="font-bold text-sm text-white mt-2">Tas Anyaman Bambu Banyuwangi</h4>
                  <p className="text-xs text-slate-400 mt-1">Dibuat handmade oleh pengrajin Desa Gintangan, Banyuwangi</p>
                </div>
              </div>

              {/* Floating Small Card 1 (Kopi) */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 p-3 bg-slate-900/90 border border-slate-800 rounded-xl shadow-xl backdrop-blur-xs flex items-center space-x-3 w-[220px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=100&auto=format&fit=crop&q=60" 
                  alt="Kopi Kerinci"
                  className="w-10 h-10 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left min-w-0">
                  <p className="text-[10px] font-bold text-blue-400 uppercase">Premium Coffee</p>
                  <p className="text-xs font-bold text-white truncate">Kopi Arabika Honey Process</p>
                  <p className="text-[10px] text-slate-400">Gunung Kerinci, Jambi</p>
                </div>
              </motion.div>

              {/* Floating Small Card 2 (Batik) */}
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-6 p-3.5 bg-slate-900/95 border border-slate-800 rounded-xl shadow-xl backdrop-blur-xs text-left w-[200px]"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center space-x-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-400 fill-current" />
                    <span className="text-[10px] font-bold text-blue-400 uppercase">Official</span>
                  </div>
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
                </div>
                <p className="text-xs font-bold text-white truncate">Batik Sutra Parang Kusumo</p>
                <div className="flex items-baseline space-x-1.5 mt-1">
                  <span className="text-xs font-black text-white">Rp1.08M</span>
                  <span className="text-[9px] text-slate-500 line-through">Rp1.20M</span>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

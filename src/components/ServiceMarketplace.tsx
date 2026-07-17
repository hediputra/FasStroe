import React, { useState } from "react";
import { 
  Laptop, Code, Globe, Shield, Database, Sparkles, MessageSquare, 
  CheckCircle2, ShoppingCart, Search, Filter, HelpCircle, UserCheck, Star
} from "lucide-react";
import { User } from "../types";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  provider: string;
  price: number;
  deliveryTime: string;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  description: string;
  benefits: string[];
  isFasTech: boolean;
}

interface ServiceMarketplaceProps {
  currentUser: User;
  onPurchaseService: (service: ServiceItem, specDetails: string) => void;
  onAddAuditLog: (action: string, details: string) => void;
}

export default function ServiceMarketplace({
  currentUser,
  onPurchaseService,
  onAddAuditLog
}: ServiceMarketplaceProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [orderSpecDetails, setOrderSpecDetails] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  const categories = [
    "All", "Website", "Software", "Aplikasi", "Jasa Desain", 
    "Jasa Programmer", "Jasa SEO", "Jasa Digital Marketing", "Jasa Branding"
  ];

  const services: ServiceItem[] = [
    // PT Fas Tech official services
    {
      id: "srv-fas-1",
      title: "Website Toko Online UMKM Modern (Go Digital)",
      category: "Website",
      provider: "PT Fas Technology Solutions",
      price: 1500000,
      deliveryTime: "7 Hari Kerja",
      rating: 4.9,
      reviewsCount: 128,
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop&q=80",
      description: "Paket pembuatan website toko online profesional premium dengan domain .com/.id, hosting cloud server kencang, support keranjang belanja otomatis, WhatsApp integration, dan CMS kelola produk mandiri.",
      benefits: [
        "Domain .com/.co.id Gratis 1 Tahun",
        "Hosting Cloud SSD Unlimited Bandwidth",
        "WhatsApp Checkout & Payment Gateway",
        "Mobile-Ready & SEO Friendly",
        "Maintenance & Panduan Selama 6 Bulan"
      ],
      isFasTech: true
    },
    {
      id: "srv-fas-2",
      title: "Landing Page Penjualan Konversi Tinggi (High CTR)",
      category: "Website",
      provider: "PT Fas Technology Solutions",
      price: 499000,
      deliveryTime: "3 Hari Kerja",
      rating: 4.8,
      reviewsCount: 94,
      imageUrl: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&auto=format&fit=crop&q=80",
      description: "Landing page penjualan satu halaman yang diformulasikan dengan teknik psikologi pemasaran tinggi untuk memaksimal konversi lead, pixel tracking Google, Meta, dan TikTok Ads.",
      benefits: [
        "1 Halaman Responsive Premium",
        "Integrasi Form Lead & WhatsApp",
        "Instalasi Facebook/Meta & TikTok Pixel",
        "Copywriting Penjualan oleh Tim Ahli",
        "Server Cepat Up-time 99.9%"
      ],
      isFasTech: true
    },
    {
      id: "srv-fas-3",
      title: "Aplikasi Android Kasir / POS Integrasi Cloud",
      category: "Aplikasi",
      provider: "PT Fas Technology Solutions",
      price: 2499000,
      deliveryTime: "14 Hari Kerja",
      rating: 5.0,
      reviewsCount: 52,
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&auto=format&fit=crop&q=80",
      description: "Sistem aplikasi kasir Point of Sales (POS) berbasis Android dengan database cloud terpusat. Cocok untuk toko fisik, kafe, depot, maupun butik UMKM.",
      benefits: [
        "Aplikasi Kasir Android Play Store",
        "Dashboard Web Laporan Real-time",
        "Mendukung Cetak Thermal Bluetooth",
        "Kelola Multi-Cabang & Multi-Kasir",
        "Laporan Laba Rugi Otomatis"
      ],
      isFasTech: true
    },
    {
      id: "srv-fas-4",
      title: "Aplikasi Android Custom & Upload Google Play",
      category: "Aplikasi",
      provider: "PT Fas Technology Solutions",
      price: 4500000,
      deliveryTime: "21 Hari Kerja",
      rating: 4.9,
      reviewsCount: 30,
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&auto=format&fit=crop&q=80",
      description: "Pembuatan aplikasi mobile custom berbasis Android menggunakan framework Flutter / React Native, dilengkapi integrasi API server-side aman oleh arsitek software PT Fas Tech.",
      benefits: [
        "Desain UI/UX Custom Interaktif",
        "Integrasi Push Notification",
        "API Security & Database Cloud",
        "Bantuan Upload Play Store Sampai Live",
        "Free Perbaikan Bug 12 Bulan"
      ],
      isFasTech: true
    },
    {
      id: "srv-fas-5",
      title: "Sistem Inventory & Gudang Enterprise (ERP)",
      category: "Software",
      provider: "PT Fas Technology Solutions",
      price: 3500000,
      deliveryTime: "10 Hari Kerja",
      rating: 4.7,
      reviewsCount: 18,
      imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=80",
      description: "Software Enterprise Resource Planning (ERP) mini untuk mengontrol manajemen stok, sirkulasi gudang masuk-keluar, barcode scanner integration, serta alerts stok menipis otomatis.",
      benefits: [
        "Database Multi-User & Enkripsi",
        "Audit Log Sirkulasi Barang",
        "Sinkronisasi Stok Marketplace",
        "Mendukung Integrasi Barcode Scanner",
        "Laporan Nilai Aset Otomatis"
      ],
      isFasTech: true
    },
    {
      id: "srv-fas-6",
      title: "Optimasi Jasa SEO Organik Bulanan (Top 1 Google)",
      category: "Jasa SEO",
      provider: "PT Fas Technology Solutions",
      price: 899000,
      deliveryTime: "30 Hari",
      rating: 4.8,
      reviewsCount: 110,
      imageUrl: "https://images.unsplash.com/photo-1562577309-4932fdd64cd1?w=400&auto=format&fit=crop&q=80",
      description: "Pekerjaan optimasi SEO on-page dan off-page agar website UMKM Anda muncul di halaman pertama pencarian Google untuk kata kunci bernilai jual tinggi.",
      benefits: [
        "Riset 20 Kata Kunci Potensial",
        "Audit Kecepatan & Struktur Web",
        "50+ Backlink Berkualitas Tinggi",
        "Optimasi Google Business Profile",
        "Laporan Mingguan Kenaikan Ranking"
      ],
      isFasTech: true
    },
    // Community Freelancer / Partner Jasa
    {
      id: "srv-com-1",
      title: "Desain Logo & Identitas Branding UMKM Estetik",
      category: "Jasa Desain",
      provider: "Bintang Creative Studio",
      price: 250000,
      deliveryTime: "3 Hari Kerja",
      rating: 4.9,
      reviewsCount: 340,
      imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&auto=format&fit=crop&q=80",
      description: "Jasa desain logo profesional modern, elegan, dan estetik untuk usaha kuliner, fashion, kopi, atau kerajinan. Dibuat eksklusif tanpa jiplakan.",
      benefits: [
        "3 Pilihan Konsep Desain Awal",
        "Revisi Sampai Puas (Unlimited)",
        "File Master AI, EPS, SVG, PNG Transparan",
        "Panduan Warna & Font Brand",
        "Siap Cetak Label/Kemasan"
      ],
      isFasTech: false
    },
    {
      id: "srv-com-2",
      title: "Branding Sosial Media Bulanan (Konten Instagram & TikTok)",
      category: "Jasa Digital Marketing",
      provider: "Sinergi Media Pratama",
      price: 990000,
      deliveryTime: "30 Hari",
      rating: 4.6,
      reviewsCount: 88,
      imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&auto=format&fit=crop&q=80",
      description: "Jasa kelola sosial media lengkap! Pembuatan 15 desain feeds, 10 reels/tiktok video, copywriting caption memikat, upload harian, dan optimasi hashtag.",
      benefits: [
        "Pembuatan Content Calendar Bulanan",
        "Copywriting & Caption Menggelitik",
        "Editing Video Reels / TikTok Menarik",
        "Riset Hashtag Target Audience",
        "Laporan Insight Engagement Rate"
      ],
      isFasTech: false
    },
    {
      id: "srv-com-3",
      title: "Jasa Foto & Video Produk UMKM Katalog Profesional",
      category: "Jasa Branding",
      provider: "Kanta Studio Fotografi",
      price: 350000,
      deliveryTime: "4 Hari Kerja",
      rating: 4.8,
      reviewsCount: 145,
      imageUrl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=400&auto=format&fit=crop&q=80",
      description: "Foto produk katalog berlatar studio profesional, menggunakan model atau model flatlay yang estetik untuk dipasang di marketplace Shopee/TikTok/FasStore.",
      benefits: [
        "10 Foto Resolusi Tinggi Retouched",
        "1 Video Review Estetik Durasi 30 Detik",
        "Peralatan Kamera & Lighting Studio Premium",
        "Properti Foto Pendukung Lengkap",
        "Pengiriman File via Google Drive Aman"
      ],
      isFasTech: false
    }
  ];

  const filteredServices = services.filter((srv) => {
    const matchesCat = selectedCategory === "All" || srv.category === selectedCategory;
    const matchesSearch = srv.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          srv.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          srv.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleOrderConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeService) return;

    if (currentUser.balance < activeService.price) {
      alert("Maaf, saldo dompet Anda tidak mencukupi untuk melakukan pemesanan layanan ini!");
      return;
    }

    onPurchaseService(activeService, orderSpecDetails);
    onAddAuditLog("SERVICE_PURCHASE", `Buyer purchased digital service: "${activeService.title}" by ${activeService.provider}. Spec: ${orderSpecDetails}`);
    
    setPurchaseSuccess(true);
    setOrderSpecDetails("");
    setTimeout(() => {
      setPurchaseSuccess(false);
      setActiveService(null);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left animate-fadeIn">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-10 shadow-lg">
        <div className="space-y-3.5 max-w-2xl">
          <span className="px-3 py-1 bg-blue-600/20 text-blue-400 border border-blue-500/30 font-black text-[10px] rounded-full uppercase tracking-wider">
            Fas Service Marketplace
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Layanan IT & Jasa Digital UMKM
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
            Bermitra langsung dengan **PT Fas Technology Solutions** dan desainer/programmer andal Indonesia untuk membangun website, aplikasi, branding, foto katalog, dan strategi marketing terpadu.
          </p>
        </div>
        <div className="shrink-0 flex items-center justify-center p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
          <Laptop className="w-14 h-14 text-blue-400" />
        </div>
      </div>

      {/* Categories slider & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 pb-4 border-b border-slate-100">
        {/* Categories row */}
        <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
          {categories.map((cat) => (
            <button
              id={`service-cat-btn-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-black rounded-full whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/10" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <input
            id="service-search-input"
            type="text"
            placeholder="Cari jasa pembuatan website, SEO, logo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs font-bold bg-slate-100 border border-slate-200/50 rounded-full px-4 py-2.5 pl-9 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.length === 0 ? (
          <div className="col-span-full py-16 text-center text-slate-400 italic font-semibold">
            Tidak menemukan jasa digital yang sesuai dengan pencarian Anda.
          </div>
        ) : (
          filteredServices.map((srv) => (
            <div 
              key={srv.id} 
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-2xs hover:shadow-xl hover:border-slate-200/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden bg-slate-50">
                  <img 
                    src={srv.imageUrl} 
                    alt={srv.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {srv.isFasTech && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-blue-600 text-white text-[9px] font-black rounded-md uppercase tracking-wider flex items-center gap-1 shadow-sm">
                      <Sparkles className="w-3 h-3 animate-spin" /> Official
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-slate-900/80 text-white text-[9px] font-black rounded-sm uppercase tracking-wide backdrop-blur-xs">
                    {srv.category}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">{srv.provider}</p>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      <span className="text-xs font-bold text-slate-700">{srv.rating}</span>
                      <span className="text-[9px] text-slate-400 font-bold">({srv.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="text-sm font-black text-slate-900 leading-snug line-clamp-2 hover:text-blue-600 transition">
                    {srv.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed font-semibold line-clamp-3">
                    {srv.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1 pt-1">
                    {srv.benefits.slice(0, 3).map((ben, bIdx) => (
                      <div key={bIdx} className="flex items-center space-x-1.5 text-[10px] text-slate-600 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span className="truncate">{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-2.5">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase block leading-none">Mulai Dari</span>
                  <span className="text-base font-black text-slate-900">Rp{srv.price.toLocaleString("id-ID")}</span>
                </div>
                
                <button
                  id={`srv-order-btn-${srv.id}`}
                  onClick={() => {
                    setActiveService(srv);
                    setOrderSpecDetails(`Kebutuhan bisnis untuk: ${srv.title}`);
                  }}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Pesan Jasa</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Interactive Detail & Purchase Overlay Modal */}
      {activeService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden border border-slate-100 shadow-2xl animate-scaleUp text-left flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[9px] font-black uppercase text-blue-400 tracking-wider">
                  {activeService.isFasTech ? "PT FAS TECH SOLUTIONS OFFICIAL SERVICE" : "PARTNER FREELANCER SERVICE"}
                </span>
                <h3 className="font-black text-sm sm:text-base leading-tight mt-0.5">{activeService.title}</h3>
              </div>
              <button 
                onClick={() => { if (!purchaseSuccess) setActiveService(null); }}
                className="text-slate-400 hover:text-white text-sm font-black p-1"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {purchaseSuccess ? (
                <div className="text-center py-8 space-y-3.5">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="text-lg font-black text-slate-950">Pemesanan Layanan Berhasil!</h3>
                  <p className="text-xs text-slate-500 font-semibold max-w-sm mx-auto leading-relaxed">
                    Sistem otomatis memotong saldo Anda senilai **Rp{activeService.price.toLocaleString("id-ID")}**. Tim spesialis kami akan menghubungi Anda di WhatsApp / Email untuk proses pengerjaan.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleOrderConfirm} className="space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Detail Jasa Digital</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">{activeService.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Benefit Layanan</h4>
                    <ul className="space-y-1.5 text-xs text-slate-700">
                      {activeService.benefits.map((b, idx) => (
                        <li key={idx} className="flex items-center space-x-2 font-semibold">
                          <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Waktu Pengerjaan:</span>
                      <span className="text-xs font-black text-slate-800">{activeService.deliveryTime}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold block uppercase">Garansi Perbaikan:</span>
                      <span className="text-xs font-black text-emerald-600">Full SLA Guaranteed</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Deskripsikan Kebutuhan / Detail Bisnis Anda:</label>
                    <textarea
                      id="spec-details-textarea"
                      rows={3}
                      value={orderSpecDetails}
                      onChange={(e) => setOrderSpecDetails(e.target.value)}
                      placeholder="Masukkan nama usaha Anda, produk utama, dan detail fitur khusus yang diinginkan..."
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  {/* Financial verification panel */}
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-500">Saldo Dompet Anda:</span>
                      <span className="text-slate-900">Rp{currentUser.balance.toLocaleString("id-ID")}</span>
                    </div>
                    <div className="flex justify-between text-xs font-black border-t border-blue-200/50 pt-1.5 text-blue-900">
                      <span>Harga Layanan:</span>
                      <span>Rp{activeService.price.toLocaleString("id-ID")}</span>
                    </div>
                    {currentUser.balance < activeService.price && (
                      <p className="text-[9px] text-rose-600 font-extrabold text-right mt-1">
                        ⚠️ Saldo tidak mencukupi. Silakan lakukan deposit saldo terlebih dahulu.
                      </p>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2.5 pt-2">
                    <button
                      id="srv-close-modal-btn"
                      type="button"
                      onClick={() => setActiveService(null)}
                      className="flex-1 py-2.5 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-300 transition"
                    >
                      Batal
                    </button>
                    <button
                      id="srv-confirm-purchase-btn"
                      type="submit"
                      disabled={currentUser.balance < activeService.price}
                      className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition disabled:opacity-50"
                    >
                      Konfirmasi Pemesanan
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

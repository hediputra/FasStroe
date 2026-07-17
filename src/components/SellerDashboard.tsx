import React, { useState } from "react";
import { 
  LayoutDashboard, ShoppingBag, ShoppingCart, Wallet, Percent, Truck, Settings, Plus,
  Sparkles, Globe, Trash2, CheckCircle2, DollarSign, UploadCloud, Barcode, Eye, ArrowUpRight,
  TrendingUp, Star, Users, Database, ShieldAlert, Award, FileText, Smartphone, Cloud, Layers, Check, QrCode
} from "lucide-react";
import { Product, Order, OrderStatus } from "../types";
import { motion, AnimatePresence } from "motion/react";
import AdsManager from "./AdsManager";

interface SellerDashboardProps {
  products: Product[];
  onAddProduct: (newProduct: Product) => void;
  onDeleteProduct: (id: string) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus, trackingNo?: string) => void;
  storeName: string;
  storeBalance: number;
  onWithdrawBalance: (amount: number) => void;
  onAddAuditLog?: (action: string, details: string) => void;
}

export default function SellerDashboard({
  products,
  onAddProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  storeName,
  storeBalance,
  onWithdrawBalance,
  onAddAuditLog,
}: SellerDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // State for Membership
  const [currentMembership, setCurrentMembership] = useState<"FREE" | "STARTER" | "BUSINESS" | "ENTERPRISE">("BUSINESS");

  // AI assistant loading indicators
  const [loadingDesc, setLoadingDesc] = useState(false);
  const [loadingKeywords, setLoadingKeywords] = useState(false);
  const [loadingTranslate, setLoadingTranslate] = useState(false);

  // Add Product Form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Makanan");
  const [newProdPrice, setNewProdPrice] = useState("");
  const [newProdDiscount, setNewProdDiscount] = useState("0");
  const [newProdStock, setNewProdStock] = useState("10");
  const [newProdDesc, setNewProdDesc] = useState("");
  const [newProdKeywords, setNewProdKeywords] = useState<string[]>([]);
  const [newProdImageUrl, setNewProdImageUrl] = useState("https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=80");
  const [newProdVariations, setNewProdVariations] = useState("Default");

  // Financial payout state
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [payoutSuccess, setPayoutSuccess] = useState(false);
  const [payoutHistory, setPayoutHistory] = useState<Array<{ id: string; date: string; amount: number; type: string; status: string }>>([
    { id: "WD-10293", date: "12 Juli 2026", amount: 1200000, type: "Bank Mandiri VA", status: "SUKSES" },
    { id: "WD-99201", date: "15 Juli 2026", amount: 450000, type: "ShopeePay", status: "SUKSES" }
  ]);

  // Bulk Upload Sim
  const [bulkFile, setBulkFile] = useState<string | null>(null);

  // Shipping setup state
  const [selectedCarrier, setSelectedCarrier] = useState("J&T Express");
  const [activeOrderToShip, setActiveOrderToShip] = useState<string | null>(null);
  const [airwaybill, setAirwaybill] = useState("");

  // Fas Ads State
  const [adsBudget, setAdsBudget] = useState("50000");
  const [adsType, setAdsType] = useState("Search Ads");
  const [adsBid, setAdsBid] = useState("1500");
  const [adsSuccess, setAdsSuccess] = useState(false);
  const [activeCampaigns, setActiveCampaigns] = useState<Array<{ id: string; type: string; product: string; budget: number; bid: number; status: string; clicks: number; views: number; roi: string }>>([
    { id: "CAM-01", type: "Search Ads", product: "Kopi Arabika Kerinci Honey Process", budget: 50000, bid: 1500, status: "AKTIF", clicks: 340, views: 5120, roi: "280%" },
    { id: "CAM-02", type: "Homepage Ads", product: "Kemeja Batik Tulis Sutra", budget: 100000, bid: 2500, status: "AKTIF", clicks: 120, views: 2400, roi: "190%" }
  ]);

  // Promos State
  const [vouchersList, setVouchersList] = useState<Array<{ code: string; type: string; disc: number; minBuy: number; status: string }>>([
    { code: "KOPIPAS", type: "Voucher Seller (Diskon)", disc: 15000, minBuy: 100000, status: "AKTIF" },
    { code: "BATIKMANTAP", type: "Voucher Cashback", disc: 50000, minBuy: 300000, status: "AKTIF" }
  ]);
  const [newPromoCode, setNewPromoCode] = useState("");
  const [newPromoType, setNewPromoType] = useState("Voucher Seller (Diskon)");
  const [newPromoDisc, setNewPromoDisc] = useState("");
  const [newPromoMinBuy, setNewPromoMinBuy] = useState("");

  // Enterprise ERP / Integration state
  const [customDomain, setCustomDomain] = useState("kopi-kerinci.fasstore.id");
  const [posSyncEnabled, setPosSyncEnabled] = useState(true);
  const [warehouseSyncEnabled, setWarehouseSyncEnabled] = useState(true);
  const [erpSyncEnabled, setErpSyncEnabled] = useState(false);
  const [accountingSyncEnabled, setAccountingSyncEnabled] = useState(true);

  const storeProducts = products.filter(p => p.storeName === storeName);
  const totalStoreSales = storeProducts.reduce((acc, p) => acc + p.salesCount, 0);

  // Calculations for Reports / Analytics (GMV, Revenue, Profit, Conversions)
  const gmvValue = storeProducts.reduce((acc, p) => acc + (p.salesCount * p.discountedPrice), 0);
  const marketplaceCommission = gmvValue * 0.025; // 2.5% flat commission simulated
  const taxValue = gmvValue * 0.11; // 11% PPN simulated
  const adminFee = storeProducts.length * 5000; // Rp5.000 flat per listing
  const netProfit = gmvValue - marketplaceCommission - taxValue - adminFee;

  // 1. AI Product Description Writer (Gemini)
  const handleGenerateAIDesc = async () => {
    if (!newProdName.trim()) {
      alert("Masukkan nama produk terlebih dahulu!");
      return;
    }
    if (currentMembership === "FREE") {
      alert("⚠️ Fitur AI Product Description terkunci! Upgrade ke Paket BUSINESS / ENTERPRISE untuk membuka.");
      return;
    }
    setLoadingDesc(true);
    try {
      const response = await fetch("/api/gemini/generate-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: newProdName,
          category: newProdCategory,
          targetVibe: "Modern, Persuasif, Mendukung Produk UMKM"
        })
      });
      const data = await response.json();
      if (data.text) {
        setNewProdDesc(data.text);
      } else {
        setNewProdDesc(`Produk premium ${newProdName} diproduksi dengan bangga menggunakan bahan baku pilihan lokal terbaik kualitas ekspor. Dikemas higienis, aman, dan siap kirim ke seluruh Indonesia.`);
      }
    } catch (err) {
      setNewProdDesc(`Produk premium ${newProdName} diproduksi dengan bangga menggunakan bahan baku pilihan lokal terbaik kualitas ekspor. Dikemas higienis, aman, dan siap kirim ke seluruh Indonesia.`);
    } finally {
      setLoadingDesc(false);
    }
  };

  // 2. AI Keyword & Tags Generator (Gemini)
  const handleGenerateAIKeywords = async () => {
    if (!newProdName.trim()) {
      alert("Masukkan nama produk terlebih dahulu!");
      return;
    }
    if (currentMembership === "FREE") {
      alert("⚠️ Fitur AI SEO Keywords terkunci! Upgrade ke Paket BUSINESS / ENTERPRISE untuk membuka.");
      return;
    }
    setLoadingKeywords(true);
    try {
      const response = await fetch("/api/gemini/keywords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: newProdName,
          category: newProdCategory
        })
      });
      const data = await response.json();
      if (data.keywords) {
        setNewProdKeywords(data.keywords);
      } else {
        setNewProdKeywords(["umkm", "lokal", "fasstore", "produk-ungulan", "asli-indonesia"]);
      }
    } catch (err) {
      setNewProdKeywords(["umkm", "lokal", "fasstore", "produk-ungulan", "asli-indonesia"]);
    } finally {
      setLoadingKeywords(false);
    }
  };

  // 3. AI Translation Widget (Gemini)
  const handleTranslateDesc = async () => {
    if (!newProdDesc.trim()) return;
    if (currentMembership === "FREE") {
      alert("⚠️ Fitur AI Translate terkunci! Upgrade ke Paket BUSINESS / ENTERPRISE untuk membuka.");
      return;
    }
    setLoadingTranslate(true);
    try {
      const response = await fetch("/api/gemini/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: newProdDesc,
          targetLang: "en"
        })
      });
      const data = await response.json();
      if (data.translatedText) {
        setNewProdDesc(data.translatedText);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingTranslate(false);
    }
  };

  // Submit adding manual product
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    // Check membership limits
    const maxLimits = { FREE: 50, STARTER: 500, BUSINESS: 2000, ENTERPRISE: 99999 };
    if (storeProducts.length >= maxLimits[currentMembership]) {
      alert(`⚠️ Gagal Menambahkan Produk! Batas katalog Anda untuk paket keanggotaan ${currentMembership} adalah ${maxLimits[currentMembership]} produk. Silakan upgrade paket membership Anda!`);
      return;
    }

    const originalVal = parseFloat(newProdPrice);
    const discPercent = parseFloat(newProdDiscount) || 0;
    const discountedPrice = originalVal - (originalVal * discPercent / 100);

    const newProd: Product = {
      id: `prod-user-${Date.now()}`,
      name: newProdName,
      storeId: "store-user",
      storeName: storeName,
      category: newProdCategory,
      imageUrl: newProdImageUrl,
      galleryUrls: [newProdImageUrl],
      rating: 5.0,
      salesCount: 0,
      originalPrice: originalVal,
      discountPercent: discPercent,
      discountedPrice: discountedPrice,
      stock: parseInt(newProdStock) || 5,
      variations: newProdVariations.split(",").map(v => v.trim()),
      description: newProdDesc || `Kategori: ${newProdCategory}. Produk UMKM lokal berkualitas asli Indonesia.`,
      specifications: {
        "Kondisi": "Baru",
        "Asal": "Produksi Lokal UMKM",
        "Kualitas": "Verified Premium",
        "Format": newProdCategory === "Digital Product" ? "Digital Link / File" : "Fisik"
      },
      weight: newProdCategory === "Digital Product" ? 0 : 350,
      isFreeShipping: true,
      isOfficial: false,
      isUmkm: true,
      keywords: newProdKeywords.length > 0 ? newProdKeywords : ["umkm lokal", "fasstore"]
    };

    onAddProduct(newProd);
    setShowAddForm(false);
    
    // Clear state
    setNewProdName("");
    setNewProdPrice("");
    setNewProdDiscount("0");
    setNewProdStock("10");
    setNewProdDesc("");
    setNewProdKeywords([]);
    setNewProdVariations("Default");
  };

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(withdrawAmount);
    if (isNaN(val) || val <= 0 || val > storeBalance) {
      alert("Masukkan nominal penarikan saldo yang valid dan tidak melebihi saldo aktif.");
      return;
    }
    onWithdrawBalance(val);
    setPayoutHistory(prev => [
      { id: `WD-${Math.floor(Date.now() / 100000)}`, date: "Hari Ini", amount: val, type: "Bank Transfer", status: "SUKSES" },
      ...prev
    ]);
    setWithdrawAmount("");
    setPayoutSuccess(true);
    setTimeout(() => setPayoutSuccess(false), 3000);
  };

  const handleShipOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!airwaybill.trim() || !activeOrderToShip) return;
    onUpdateOrderStatus(activeOrderToShip, OrderStatus.SHIPPED, airwaybill);
    setAirwaybill("");
    setActiveOrderToShip(null);
    alert("Pesanan berhasil dikirim dengan nomor resi: " + airwaybill);
  };

  // Create Campaign Promo
  const handleCreatePromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromoCode || !newPromoDisc) return;
    const p = {
      code: newPromoCode.toUpperCase().replace(/\s+/g, ""),
      type: newPromoType,
      disc: parseFloat(newPromoDisc),
      minBuy: parseFloat(newPromoMinBuy) || 0,
      status: "AKTIF"
    };
    setVouchersList(prev => [p, ...prev]);
    setNewPromoCode("");
    setNewPromoDisc("");
    setNewPromoMinBuy("");
    alert(`Sukses meluncurkan promo baru "${p.code}" ke jaringan FasStore!`);
  };

  // Launch sponsored internal ads
  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    const bdg = parseFloat(adsBudget);
    const bid = parseFloat(adsBid);
    const newCamp = {
      id: `CAM-0${activeCampaigns.length + 1}`,
      type: adsType,
      product: storeProducts[0]?.name || "Produk Pilihan Utama",
      budget: bdg,
      bid: bid,
      status: "AKTIF",
      clicks: 0,
      views: 0,
      roi: "0%"
    };
    setActiveCampaigns(prev => [newCamp, ...prev]);
    setAdsSuccess(true);
    setTimeout(() => setAdsSuccess(false), 3000);
  };

  const handleUpgradeMembership = (pkg: "STARTER" | "BUSINESS" | "ENTERPRISE", price: number) => {
    if (storeBalance < price) {
      alert("Maaf, saldo dompet Anda tidak mencukupi untuk melakukan upgrade otomatis. Silakan lakukan penjualan produk terlebih dahulu.");
      return;
    }
    onWithdrawBalance(price);
    setCurrentMembership(pkg);
    alert(`Selamat! Toko Anda berhasil di-upgrade ke keanggotaan paket ${pkg}. Seluruh benefit premium kini aktif!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row gap-8 text-left">
        
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 bg-slate-900 text-slate-300 rounded-3xl p-5 border border-slate-800 shrink-0 self-start">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 mb-6 space-y-1.5">
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Verified Merchant</h4>
              <span className="px-1.5 py-0.5 bg-blue-600 text-white font-black text-[8px] rounded-sm">{currentMembership}</span>
            </div>
            <h3 className="font-extrabold text-white text-xs truncate">{storeName}</h3>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "products", label: "Katalog Produk", icon: ShoppingBag },
              { id: "orders", label: "Pesanan Masuk", icon: ShoppingCart },
              { id: "wallet", label: "Dompet & Keuangan", icon: Wallet },
              { id: "ads", label: "Fas Ads & Sponsored", icon: TrendingUp },
              { id: "promos", label: "Promotion Engine", icon: Percent },
              { id: "enterprise", label: "POS & ERP Sync", icon: Layers },
              { id: "membership", label: "Membership Paket", icon: Award },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  id={`seller-tab-btn-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeTab === item.id 
                      ? "bg-blue-600 text-white shadow-md shadow-blue-900/30" 
                      : "hover:bg-slate-800 hover:text-white text-slate-400"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content Panel Area */}
        <main className="flex-1 space-y-6">
          
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">Seller Center Dashboard</h1>
                  <p className="text-xs text-slate-500 font-semibold">Tinjau metrik kinerja finansial, laporan GMV, dan optimalkan produk Anda.</p>
                </div>
                <button
                  id="seller-add-prod-btn"
                  onClick={() => {
                    setActiveTab("products");
                    setShowAddForm(true);
                  }}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Produk Baru</span>
                </button>
              </div>

              {/* Performance Grid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Gross GMV</span>
                    <span className="text-base font-black text-slate-900 block">Rp{gmvValue.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Saldo Aktif</span>
                    <span className="text-base font-black text-slate-900 block">Rp{storeBalance.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Produk Terjual</span>
                    <span className="text-base font-black text-slate-900 block">{totalStoreSales}+ Pcs</span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Konversi Toko</span>
                    <span className="text-base font-black text-slate-900 block">3.8% (Tinggi)</span>
                  </div>
                </div>
              </div>

              {/* GMV and Profit Breakdown Chart Sim */}
              <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-3xs">
                <h3 className="text-sm font-bold text-slate-950 mb-4">Statistik Finansial Bulanan</h3>
                <div className="h-44 flex items-end justify-between gap-2.5 pt-4 border-b border-slate-100">
                  {[
                    { month: "Feb", gmv: 80, profit: 40 },
                    { month: "Mar", gmv: 120, profit: 65 },
                    { month: "Apr", gmv: 180, profit: 110 },
                    { month: "Mei", gmv: 230, profit: 140 },
                    { month: "Jun", gmv: 310, profit: 195 },
                    { month: "Jul (Est)", gmv: 390, profit: 245 },
                  ].map((data, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                      <div className="w-full flex items-end justify-center gap-1.5 h-full">
                        <div 
                          className="w-3 bg-blue-100 hover:bg-blue-200 rounded-t-xs transition-all duration-500" 
                          style={{ height: `${(data.gmv / 390) * 100}%` }}
                          title={`GMV: Rp${(data.gmv * 10000).toLocaleString()}`}
                        />
                        <div 
                          className="w-3 bg-blue-600 hover:bg-blue-700 rounded-t-xs transition-all duration-500" 
                          style={{ height: `${(data.profit / 390) * 100}%` }}
                          title={`Net Profit: Rp${(data.profit * 10000).toLocaleString()}`}
                        />
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold">{data.month}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4 mt-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-100 rounded-sm inline-block"></span> Omzet GMV</div>
                  <div className="flex items-center gap-1"><span className="w-3 h-3 bg-blue-600 rounded-sm inline-block"></span> Profit Bersih</div>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">Katalog & Produk Digital</h1>
                  <p className="text-xs text-slate-500 font-semibold">Unggah produk fisik atau produk digital (source code, plugin, ebook, license, template).</p>
                </div>
                <button
                  id="toggle-add-form-btn"
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{showAddForm ? "Tutup Form" : "Upload Baru"}</span>
                </button>
              </div>

              {/* Add Product Form with AI Capabilities */}
              {showAddForm && (
                <form onSubmit={handleFormSubmit} className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-4">
                  <h3 className="text-base font-extrabold text-slate-900">Formulir Tambah Produk UMKM</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Nama Produk:</label>
                      <input
                        id="form-product-name"
                        type="text"
                        placeholder="Contoh: Kopi Lintong Premium"
                        value={newProdName}
                        onChange={(e) => setNewProdName(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Kategori / Format:</label>
                      <select
                        id="form-product-category"
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                      >
                        <option>Makanan</option>
                        <option>Minuman</option>
                        <option>Fashion</option>
                        <option>Kerajinan</option>
                        <option>Rumah Tangga</option>
                        <option>Digital Product</option>
                        <option>Template Website</option>
                        <option>Lisensi Software</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Harga (Rupiah):</label>
                      <input
                        id="form-product-price"
                        type="number"
                        placeholder="Contoh: 25000"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Diskon (%):</label>
                      <input
                        id="form-product-discount"
                        type="number"
                        min="0"
                        max="90"
                        value={newProdDiscount}
                        onChange={(e) => setNewProdDiscount(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Stok Produk:</label>
                      <input
                        id="form-product-stock"
                        type="number"
                        value={newProdStock}
                        onChange={(e) => setNewProdStock(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Variasi / Opsi Unduhan:</label>
                    <input
                      id="form-product-variations"
                      type="text"
                      placeholder="Contoh: Biji Utuh, Gilingan Kasar atau ZIP File, Source Code"
                      value={newProdVariations}
                      onChange={(e) => setNewProdVariations(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Image Unsplash URL:</label>
                    <input
                      id="form-product-image"
                      type="text"
                      value={newProdImageUrl}
                      onChange={(e) => setNewProdImageUrl(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                    />
                  </div>

                  {/* AI Copywriting Helpers */}
                  <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 flex flex-wrap gap-2.5 items-center">
                    <span className="text-[10px] font-black uppercase text-blue-600 flex items-center gap-1 shrink-0">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>FasStore AI Suite (Gemini):</span>
                    </span>
                    <button
                      id="ai-generate-desc-btn"
                      type="button"
                      onClick={handleGenerateAIDesc}
                      disabled={loadingDesc}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
                    >
                      {loadingDesc ? "Generating..." : "AI Tulis Deskripsi"}
                    </button>
                    <button
                      id="ai-keywords-btn"
                      type="button"
                      onClick={handleGenerateAIKeywords}
                      disabled={loadingKeywords}
                      className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold text-[10px] rounded-lg transition cursor-pointer"
                    >
                      {loadingKeywords ? "Generating..." : "AI Keyword & SEO"}
                    </button>
                    <button
                      id="ai-translate-desc-form-btn"
                      type="button"
                      onClick={handleTranslateDesc}
                      disabled={loadingTranslate}
                      className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-700 font-bold text-[10px] rounded-lg transition cursor-pointer"
                    >
                      {loadingTranslate ? "Translating..." : "Translate (English)"}
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Deskripsi / Link Unduh Digital:</label>
                    <textarea
                      id="form-product-desc"
                      rows={4}
                      placeholder="Masukkan penjelasan lengkap produk Anda."
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                    />
                  </div>

                  {newProdKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {newProdKeywords.map((k) => (
                        <span key={k} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold rounded-md">
                          #{k}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      id="cancel-add-form-btn"
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="px-4 py-2 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-300 transition cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      id="submit-product-btn"
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl hover:bg-blue-700 transition cursor-pointer"
                    >
                      Publish Katalog
                    </button>
                  </div>
                </form>
              )}

              {/* Bulk Excel upload simulator */}
              <div className="p-5 border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-2xl text-center space-y-3.5">
                <div className="flex flex-col items-center justify-center">
                  <UploadCloud className="w-10 h-10 text-slate-400 mb-1" />
                  <h4 className="font-extrabold text-sm text-slate-900">Upload Produk Massal (Bulk Import)</h4>
                  <p className="text-xs text-slate-500 max-w-sm">Tambahkan ratusan produk digital atau produk fisik menggunakan file CSV / Excel template.</p>
                </div>
                <div className="inline-flex items-center justify-center">
                  <label className="px-4 py-2 bg-white hover:bg-slate-50 border border-slate-200 font-bold text-xs rounded-xl cursor-pointer shadow-3xs transition">
                    <span>Pilih File Excel / CSV</span>
                    <input 
                      id="bulk-upload-csv-input"
                      type="file" 
                      accept=".csv, .xlsx, .xls" 
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          alert(`Sukses mengunggah file "${e.target.files[0].name}". Menambahkan produk otomatis ke katalog.`);
                        }
                      }} 
                      className="hidden" 
                    />
                  </label>
                </div>
              </div>

              {/* Products Table list */}
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-3xs">
                <table className="w-full text-xs text-slate-700 border-collapse text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 uppercase font-black tracking-wider text-[10px]">
                    <tr>
                      <th className="p-4">Produk</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Harga Jual</th>
                      <th className="p-4">Stok</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {storeProducts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-400 italic">Belum ada katalog diterbitkan.</td>
                      </tr>
                    ) : (
                      storeProducts.map((p) => (
                        <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50/30 transition">
                          <td className="p-4 flex items-center space-x-3 font-semibold text-slate-800">
                            <img src={p.imageUrl} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-100" referrerPolicy="no-referrer" />
                            <div className="min-w-0 max-w-xs">
                              <p className="font-bold text-slate-900 truncate">{p.name}</p>
                              <div className="flex gap-2.5 mt-0.5 text-[9px] text-slate-400 font-bold">
                                <span>Terjual: {p.salesCount}</span>
                                <button onClick={() => alert("Menampilkan QR Code unik untuk kemasan produk ini...")} className="text-blue-500 hover:underline flex items-center gap-0.5">
                                  <QrCode className="w-3 h-3" /> QR-Code
                                </button>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 font-bold text-slate-500">{p.category}</td>
                          <td className="p-4 font-bold text-slate-900">Rp{p.discountedPrice.toLocaleString("id-ID")}</td>
                          <td className="p-4 font-extrabold text-slate-800">{p.stock}</td>
                          <td className="p-4 text-right">
                            <button
                              id={`delete-product-btn-${p.id}`}
                              onClick={() => {
                                if (confirm(`Hapus produk "${p.name}"?`)) onDeleteProduct(p.id);
                              }}
                              className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Pesanan Masuk</h1>
                <p className="text-xs text-slate-500 font-semibold">Tinjau, kemas, dan konfirmasikan nomor resi Biteship/KiriminaJa otomatis.</p>
              </div>

              {activeOrderToShip && (
                <form onSubmit={handleShipOrderSubmit} className="p-5 bg-blue-50 border border-blue-200 rounded-2xl text-left space-y-3.5">
                  <h3 className="text-sm font-black text-blue-900 flex items-center gap-1">
                    <Truck className="w-4 h-4" />
                    <span>Input Resi Pengiriman - Order #{activeOrderToShip.slice(-6).toUpperCase()}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Pilih Ekspedisi:</label>
                      <select 
                        value={selectedCarrier}
                        onChange={(e) => setSelectedCarrier(e.target.value)}
                        className="w-full text-xs font-bold border border-slate-200 bg-white p-2.5 rounded-xl"
                      >
                        <option>J&T Express</option>
                        <option>JNE Regular</option>
                        <option>SiCepat Gokil</option>
                        <option>KiriminaJa Cargo</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Nomor Airwaybill (Resi):</label>
                      <input
                        id="ship-airwaybill-input"
                        type="text"
                        placeholder="Contoh: JNT-99201928"
                        value={airwaybill}
                        onChange={(e) => setAirwaybill(e.target.value)}
                        className="w-full text-xs font-bold border border-slate-200 bg-white p-2.5 rounded-xl"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setActiveOrderToShip(null)} className="px-3.5 py-2 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl">Batal</button>
                    <button type="submit" className="px-3.5 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md">Kirim Resi</button>
                  </div>
                </form>
              )}

              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-3xs">
                <table className="w-full text-xs text-slate-700 border-collapse text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 uppercase font-black tracking-wider text-[10px]">
                    <tr>
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Pembeli</th>
                      <th className="p-4">Produk</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-400 italic">Belum ada transaksi penjualan hari ini.</td>
                      </tr>
                    ) : (
                      orders.map((o) => (
                        <tr key={o.id} className="border-b border-slate-50 hover:bg-slate-50/30 transition">
                          <td className="p-4 font-mono font-bold text-slate-900">#{o.id.slice(-6).toUpperCase()}</td>
                          <td className="p-4 font-bold text-slate-700">{o.buyerName}</td>
                          <td className="p-4 font-semibold text-slate-600">
                            {o.items.map((i, idx) => (
                              <p key={idx}>{i.product.name} ({i.quantity}x)</p>
                            ))}
                          </td>
                          <td className="p-4 font-bold text-slate-900">Rp{o.finalAmount.toLocaleString("id-ID")}</td>
                          <td className="p-4">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                              o.status === OrderStatus.UNPAID ? "bg-amber-50 text-amber-600" :
                              o.status === OrderStatus.PROCESSING ? "bg-blue-50 text-blue-600" :
                              o.status === OrderStatus.SHIPPED ? "bg-indigo-50 text-indigo-600" :
                              o.status === OrderStatus.COMPLETED ? "bg-emerald-50 text-emerald-600" :
                              "bg-rose-50 text-rose-600"
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {o.status === OrderStatus.PROCESSING && (
                              <button
                                id={`process-order-btn-${o.id}`}
                                onClick={() => setActiveOrderToShip(o.id)}
                                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded-lg transition"
                              >
                                Proses Kirim
                              </button>
                            )}
                            {o.status === OrderStatus.SHIPPED && (
                              <span className="text-[10px] text-slate-400 italic">In Transit</span>
                            )}
                            {o.status === OrderStatus.COMPLETED && (
                              <span className="text-[10px] text-emerald-500 font-bold">Dana Released</span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WALLET TAB */}
          {activeTab === "wallet" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Dompet & Keuangan</h1>
                <p className="text-xs text-slate-500 font-semibold">Tarik saldo merchant, tinjau potongan komisi, PPN 11%, dan biaya administrasi.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-slate-950 text-white rounded-3xl col-span-1 space-y-4 shadow-lg">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-black block">Saldo Tersedia</span>
                    <h3 className="text-3xl font-black text-blue-400 mt-1">Rp{storeBalance.toLocaleString("id-ID")}</h3>
                  </div>
                  <p className="text-[10px] text-slate-400">Proteksi asuransi legalitas PT Fas Technology Solutions aman dan diawasi OJK.</p>
                </div>

                <div className="p-6 bg-white border border-slate-100 rounded-3xl col-span-2 space-y-3.5">
                  <h3 className="text-sm font-extrabold text-slate-950">Tarik Pendapatan Langsung (Instant Withdrawal)</h3>
                  <form onSubmit={handleWithdrawal} className="space-y-3">
                    <input
                      id="withdraw-amount-input"
                      type="number"
                      placeholder="Masukkan nominal penarikan (Contoh: 100000)"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                      required
                    />
                    <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer">
                      Kirim Instruksi Penarikan Saldo
                    </button>
                  </form>
                  {payoutSuccess && (
                    <div className="p-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-bold">
                      Sukses! Dana berhasil ditransfer ke Bank rujukan Anda.
                    </div>
                  )}
                </div>
              </div>

              {/* Financial statements table detailing commissions & taxes */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-3xs space-y-4">
                <h3 className="text-sm font-extrabold text-slate-950">Laporan Potongan Finansial & Pajak Toko (PPN 11%)</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-600">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Gross GMV</p>
                    <p className="text-sm font-black text-slate-950 mt-1">Rp{gmvValue.toLocaleString("id-ID")}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Komisi Marketplace (2.5%)</p>
                    <p className="text-sm font-black text-rose-600 mt-1">-Rp{marketplaceCommission.toLocaleString("id-ID")}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Pajak PPN (11%)</p>
                    <p className="text-sm font-black text-rose-600 mt-1">-Rp{taxValue.toLocaleString("id-ID")}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Biaya Admin Platform</p>
                    <p className="text-sm font-black text-rose-600 mt-1">-Rp{adminFee.toLocaleString("id-ID")}</p>
                  </div>
                </div>
              </div>

              {/* Payout Logs Ledger */}
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-3xs">
                <h3 className="text-xs text-slate-400 uppercase font-black tracking-wider p-4 bg-slate-50 border-b border-slate-100">Riwayat Penarikan Dana</h3>
                <table className="w-full text-xs text-slate-700 border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] uppercase font-black tracking-wider text-slate-400">
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Tanggal</th>
                      <th className="p-3">Nominal</th>
                      <th className="p-3">Metode VA</th>
                      <th className="p-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payoutHistory.map((h) => (
                      <tr key={h.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/20">
                        <td className="p-3 font-mono font-bold text-slate-900">{h.id}</td>
                        <td className="p-3 font-semibold text-slate-500">{h.date}</td>
                        <td className="p-3 font-black text-slate-900">Rp{h.amount.toLocaleString("id-ID")}</td>
                        <td className="p-3 font-semibold text-slate-400">{h.type}</td>
                        <td className="p-3 text-right font-black text-emerald-600">{h.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FAS ADS TAB */}
          {activeTab === "ads" && (
            <AdsManager 
              products={products} 
              storeName={storeName} 
              onAddAuditLog={onAddAuditLog} 
            />
          )}

          {/* PROMOTIONS TAB */}
          {activeTab === "promos" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Promotion Engine</h1>
                <p className="text-xs text-slate-500 font-semibold">Tingkatkan retensi pembeli dengan menerbitkan Voucher Cashback, Ongkir, Campaign, atau Referral.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {/* Form creator */}
                <div className="md:col-span-1 p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <h3 className="font-black text-slate-900 text-sm">Rilis Voucher Promo Baru</h3>
                  <form onSubmit={handleCreatePromo} className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Kode Promo:</label>
                      <input 
                        type="text"
                        placeholder="Contoh: MERDEKAGO"
                        value={newPromoCode}
                        onChange={(e) => setNewPromoCode(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Tipe Promosi:</label>
                      <select 
                        value={newPromoType}
                        onChange={(e) => setNewPromoType(e.target.value)}
                        className="w-full text-xs font-bold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                      >
                        <option>Voucher Seller (Diskon)</option>
                        <option>Voucher Cashback Koin</option>
                        <option>Voucher Ongkir Toko</option>
                        <option>Birthday Voucher Spesifik</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Nominal Diskon (Rp):</label>
                      <input 
                        type="number"
                        placeholder="Contoh: 20000"
                        value={newPromoDisc}
                        onChange={(e) => setNewPromoDisc(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Min. Pembelian (Rp):</label>
                      <input 
                        type="number"
                        placeholder="Contoh: 100000"
                        value={newPromoMinBuy}
                        onChange={(e) => setNewPromoMinBuy(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                      />
                    </div>

                    <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer">
                      Terbitkan Voucher Promo
                    </button>
                  </form>
                </div>

                {/* Promo list table */}
                <div className="md:col-span-2 p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <h3 className="font-black text-slate-950 text-sm">Daftar Voucher Toko yang Mengudara</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {vouchersList.map((vch) => (
                      <div key={vch.code} className="border border-slate-100 bg-slate-50 rounded-2xl p-4 flex justify-between items-center">
                        <div className="space-y-1">
                          <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 font-black text-[9px] rounded-md tracking-wider uppercase inline-block">
                            {vch.type}
                          </span>
                          <h4 className="font-extrabold text-slate-900 text-xs">{vch.code}</h4>
                          <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                            Potongan Rp{vch.disc.toLocaleString()} - Min. Buy Rp{vch.minBuy.toLocaleString()}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-black text-[9px] rounded-md uppercase">
                          {vch.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ENTERPRISE INTEGRATION TAB */}
          {activeTab === "enterprise" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Enterprise Integrations & POS</h1>
                <p className="text-xs text-slate-500 font-semibold">Hubungkan katalog FasStore Anda secara instan ke program kasir toko fisik, kontrol logistik pergudangan, ERP, dan akuntansi.</p>
              </div>

              {/* Sub features map */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {/* POS Sync config */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                      <Smartphone className="w-5 h-5 text-blue-600" />
                      <span>Sistem POS (Point of Sales) Kasir</span>
                    </h3>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={posSyncEnabled} 
                        onChange={() => setPosSyncEnabled(!posSyncEnabled)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Sinkronkan harga dan batas stok produk katalog FasStore secara otomatis dengan program tablet kasir di gerai retail offline Anda.
                  </p>
                </div>

                {/* Warehouse Integration */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                      <Database className="w-5 h-5 text-blue-600" />
                      <span>Logistik Gudang & Inventory</span>
                    </h3>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={warehouseSyncEnabled} 
                        onChange={() => setWarehouseSyncEnabled(!warehouseSyncEnabled)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Sistem pemrosesan logistik pintar. Menghubungkan pelacakan barcode fisik barang dengan persediaan gudang pusat agar tidak terjadi oversold.
                  </p>
                </div>

                {/* Custom Domain mapping */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4 col-span-1 md:col-span-2">
                  <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                    <Globe className="w-5 h-5 text-blue-600" />
                    <span>Website Toko Sendiri (Custom Domain Mapping)</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    Ubah halaman etalase toko digital FasStore Anda menjadi domain milik Anda sendiri secara mandiri (misal: www.kopikerincisejahtera.com).
                  </p>
                  <div className="flex gap-4">
                    <input 
                      type="text"
                      value={customDomain}
                      onChange={(e) => setCustomDomain(e.target.value)}
                      className="text-xs font-bold border border-slate-200 bg-slate-50 p-2.5 rounded-xl flex-1 max-w-sm"
                    />
                    <button 
                      onClick={() => alert(`Custom Domain "${customDomain}" berhasil dikonfigurasi! Harap arahkan CNAME record DNS Anda ke server PT Fas Technology Solutions.`)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
                    >
                      Hubungkan Domain
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* MEMBERSHIP TAB */}
          {activeTab === "membership" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Paket Membership Seller</h1>
                <p className="text-xs text-slate-500 font-semibold">Tingkatkan performa usaha Anda dengan memilih paket yang sesuai dengan volume transaksi penjualan.</p>
              </div>

              {/* Package cards list */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
                {[
                  { name: "FREE", price: 0, desc: "Batas 50 produk, statistik dasar, tanpa prioritas pencarian, support umum.", enabled: currentMembership === "FREE" },
                  { name: "STARTER", price: 99000, desc: "Batas 500 produk, statistik lengkap, prioritas pencarian, voucher toko, chat broadcast.", enabled: currentMembership === "STARTER" },
                  { name: "BUSINESS", price: 199000, desc: "Batas 2.000 produk, landing page toko khusus, asisten AI Product Description, AI SEO, AI translate.", enabled: currentMembership === "BUSINESS" },
                  { name: "ENTERPRISE", price: 499000, desc: "Unlimited produk, prioritas support, akses API, integrasi POS, ERP gudang, custom domain.", enabled: currentMembership === "ENTERPRISE" },
                ].map((pkg) => (
                  <div 
                    key={pkg.name} 
                    className={`border rounded-3xl p-5 space-y-4 flex flex-col justify-between ${
                      pkg.enabled ? "ring-2 ring-blue-600 shadow-md bg-blue-50/20 border-blue-200" : "border-slate-100 bg-white"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-slate-900 text-sm">{pkg.name}</span>
                        {pkg.enabled && <span className="px-2 py-0.5 bg-blue-600 text-white font-black text-[8px] rounded-sm">AKTIF</span>}
                      </div>
                      <h3 className="text-base font-black text-slate-900">
                        {pkg.price === 0 ? "Gratis" : `Rp${pkg.price.toLocaleString("id-ID")}`} <span className="text-[10px] text-slate-400 font-bold">/ bln</span>
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">{pkg.desc}</p>
                    </div>

                    {!pkg.enabled ? (
                      <button
                        id={`upgrade-membership-btn-${pkg.name.toLowerCase()}`}
                        onClick={() => handleUpgradeMembership(pkg.name as any, pkg.price)}
                        className="w-full py-2 bg-slate-950 text-white hover:bg-slate-900 font-black text-xs rounded-xl transition cursor-pointer"
                      >
                        Beli Paket Ini
                      </button>
                    ) : (
                      <span className="w-full py-2 bg-emerald-100 text-emerald-800 text-center font-black text-xs rounded-xl block">
                        Paket Anda
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

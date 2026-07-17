import React, { useState } from "react";
import { 
  Award, Coins, Users, QrCode, Link2, Share2, DollarSign, Download, 
  Percent, ArrowUpRight, CheckCircle2, TrendingUp, Sparkles, UserCheck, Heart, ShieldAlert 
} from "lucide-react";
import { User, Product } from "../types";

interface LoyaltyAffiliateProps {
  currentUser: User;
  products: Product[];
  onAddCommission: (amount: number) => void;
  onAddAuditLog: (action: string, details: string) => void;
}

export default function LoyaltyAffiliate({
  currentUser,
  products,
  onAddCommission,
  onAddAuditLog
}: LoyaltyAffiliateProps) {
  const [activeTab, setActiveTab] = useState("loyalty");

  // Affiliate State
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || "");
  const [generatedLink, setGeneratedLink] = useState("");
  const [referralType, setReferralType] = useState("Buyer");
  const [referralSuccess, setReferralSuccess] = useState(false);
  const [referralMessage, setReferralMessage] = useState("");

  // Affiliate Stats Mock
  const [affiliateStats, setAffiliateStats] = useState({
    clicks: 1240,
    salesCount: 45,
    conversionRate: 3.63,
    totalCommission: 345000,
    withdrawn: 150000,
    pendingClearance: 195000
  });

  // Level thresholds
  const getLevelInfo = (points: number) => {
    if (points >= 10000) return { level: "Diamond", color: "from-cyan-500 to-blue-600", multiplier: "1.5x Koin", cashback: "10%", minPoints: 10000 };
    if (points >= 5000) return { level: "Diamond", color: "from-cyan-500 to-blue-600", multiplier: "1.5x Koin", cashback: "10%", minPoints: 10000 };
    if (points >= 2500) return { level: "Platinum", color: "from-indigo-500 to-purple-600", multiplier: "1.3x Koin", cashback: "5%", minPoints: 5000 };
    if (points >= 1000) return { level: "Gold", color: "from-yellow-500 to-amber-600", multiplier: "1.2x Koin", cashback: "2%", minPoints: 2500 };
    if (points >= 300) return { level: "Silver", color: "from-slate-400 to-slate-500", multiplier: "1.1x Koin", cashback: "Free Ongkir", minPoints: 1000 };
    return { level: "Bronze", color: "from-amber-700 to-amber-900", multiplier: "1.0x Koin", cashback: "Basic Benefits", minPoints: 300 };
  };

  const levelInfo = getLevelInfo(currentUser.points);

  const handleGenerateLink = () => {
    const prod = products.find(p => p.id === selectedProductId);
    if (!prod) return;
    const link = `https://fasstore.com/product/${prod.id}?ref=${currentUser.id}&utm_medium=affiliate`;
    setGeneratedLink(link);
    onAddAuditLog("GENERATE_AFFILIATE_LINK", `User generated affiliate link for product: "${prod.name}"`);
  };

  const handleWithdrawCommission = () => {
    if (affiliateStats.pendingClearance <= 0) {
      alert("Tidak ada komisi afiliasi yang bisa dicairkan saat ini.");
      return;
    }
    const amt = affiliateStats.pendingClearance;
    onAddCommission(amt);
    setAffiliateStats(prev => ({
      ...prev,
      withdrawn: prev.withdrawn + amt,
      pendingClearance: 0
    }));
    onAddAuditLog("AFFILIATE_WITHDRAWAL", `User withdrew Rp${amt.toLocaleString("id-ID")} from Affiliate Commission Balance into store/user wallet.`);
    alert(`Sukses menarik Rp${amt.toLocaleString("id-ID")} komisi afiliasi langsung ke Saldo Dompet Anda!`);
  };

  const handleGenerateReferral = (e: React.FormEvent) => {
    e.preventDefault();
    const mockCodes: Record<string, string> = {
      Buyer: "REFBUY-FAS-9921",
      Seller: "REFSEL-UMKM-1029",
      UMKM: "REFUMK-DESA-0019",
      Desa: "REFDES-MANDIRI-220",
      Pemerintah: "REFGOB-DIGITAL-55",
      Influencer: "REFINF-TIKTOK-442",
      Affiliate: "REFAFF-MARKET-882"
    };

    const code = mockCodes[referralType];
    setReferralMessage(`Kode Referral Resmi Anda (${referralType}): "${code}". Bagikan ke jejaring sosial Anda untuk mendapatkan komisi 2.5% dari seluruh transaksi rujukan!`);
    setReferralSuccess(true);
    onAddAuditLog("GENERATE_REFERRAL", `User generated referral code for segment: ${referralType}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left animate-fadeIn">
      
      {/* Title Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="space-y-3 max-w-xl">
          <span className="px-2.5 py-1 bg-amber-500 text-slate-900 font-black text-[10px] rounded-md uppercase tracking-wider">Enterprise Network</span>
          <h1 className="text-3xl font-black tracking-tight leading-tight">Hub Afiliasi, Referral & Loyalty</h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-semibold">
            Tingkatkan level keanggotaan Anda, kumpulkan poin reward untuk ditukar voucher belanja, bagikan referral produk, atau tarik komisi program afiliasi langsung ke saldo Anda.
          </p>
        </div>
        <div className="shrink-0 flex items-center justify-center p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
          <Award className="w-14 h-14 text-amber-400" />
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-slate-200 mb-8 overflow-x-auto whitespace-nowrap">
        {[
          { id: "loyalty", label: "Program Loyalty & Koin", icon: Coins },
          { id: "affiliate", label: "Affiliate Center", icon: Link2 },
          { id: "referral", label: "Referral Ecosystem", icon: Users },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              id={`la-tab-btn-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-5 py-3.5 border-b-2 font-black text-xs uppercase tracking-wider transition cursor-pointer ${
                activeTab === tab.id 
                  ? "border-blue-600 text-blue-600" 
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Loyalty Tab content */}
      {activeTab === "loyalty" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Points Overview Box */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Level Tier Card */}
            <div className={`p-6 rounded-3xl bg-gradient-to-br ${levelInfo.color} text-white space-y-4 shadow-lg flex flex-col justify-between`}>
              <div>
                <span className="text-[10px] font-black uppercase text-white/70 tracking-widest block">Membership Level</span>
                <h3 className="text-3xl font-black">{levelInfo.level} Tier</h3>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-white/95">
                  <span>Kecepatan Poin:</span>
                  <span>{levelInfo.multiplier}</span>
                </div>
                <div className="flex justify-between text-xs font-bold text-white/95 border-t border-white/10 pt-1.5">
                  <span>Cashback Benefit:</span>
                  <span>{levelInfo.cashback}</span>
                </div>
              </div>
            </div>

            {/* Loyalty points card */}
            <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Poin Reward Aktif</span>
                  <h3 className="text-3xl font-black text-slate-900 mt-1">{currentUser.points} Poin</h3>
                </div>
                <Award className="w-8 h-8 text-blue-500" />
              </div>
              <div className="space-y-2">
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-1000" 
                    style={{ width: `${Math.min(100, (currentUser.points / levelInfo.minPoints) * 100)}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 font-extrabold text-right">
                  {currentUser.points} / {levelInfo.minPoints} Poin Menuju Tier Selanjutnya
                </p>
              </div>
            </div>

            {/* Coins Balance Card */}
            <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Koin FasStore</span>
                  <h3 className="text-3xl font-black text-amber-500 mt-1">🪙 {currentUser.coins} Koin</h3>
                </div>
                <Coins className="w-8 h-8 text-amber-400" />
              </div>
              <div className="space-y-1 bg-amber-50 p-3 rounded-2xl border border-amber-100">
                <span className="text-[9px] font-black text-amber-800 uppercase block">FasStore Coins Standard:</span>
                <p className="text-[10px] text-amber-700 font-semibold leading-relaxed">
                  1 Koin = Rp1. Gunakan koin ini secara langsung untuk memotong nominal pembayaran saat belanja produk fisik maupun digital!
                </p>
              </div>
            </div>
          </div>

          {/* Perks & Benefits tier comparison table */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-2xs">
            <h3 className="font-black text-slate-900 text-base mb-4 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <span>Privilege & Benefit Membership Program</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { name: "Bronze", points: "0 Poin", active: currentUser.points < 300, color: "border-amber-700/20 bg-amber-50/20", perks: ["Voucher Toko", "Membeli Produk Fisik", "Basic Support", "1x Points Multiply"] },
                { name: "Silver", points: "300 Poin", active: currentUser.points >= 300 && currentUser.points < 1000, color: "border-slate-400/20 bg-slate-50/20", perks: ["Semua Benefit Bronze", "Gratis Ongkir Bulanan", "Prioritas Pencarian", "1.1x Points Multiply"] },
                { name: "Gold", points: "1000 Poin", active: currentUser.points >= 1000 && currentUser.points < 2500, color: "border-yellow-500/20 bg-yellow-50/20", perks: ["Semua Benefit Silver", "Cashback Belanja 2%", "Akses Diskon Campaign", "1.2x Points Multiply"] },
                { name: "Platinum", points: "2500 Poin", active: currentUser.points >= 2500 && currentUser.points < 5000, color: "border-indigo-500/20 bg-indigo-50/20", perks: ["Semua Benefit Gold", "Cashback Belanja 5%", "Dedicated Chat Support", "1.3x Points Multiply", "Bebas Biaya Admin"] },
                { name: "Diamond", points: "5000+ Poin", active: currentUser.points >= 5000, color: "border-cyan-500/20 bg-cyan-50/20", perks: ["Semua Benefit Platinum", "Cashback Belanja 10%", "Undangan Eksklusif UMKM", "1.5x Points Multiply", "Layanan POS POS & ERP Terintegrasi"] }
              ].map((tier) => (
                <div 
                  key={tier.name} 
                  className={`border rounded-2xl p-4 space-y-3.5 transition flex flex-col justify-between ${
                    tier.active ? "ring-2 ring-blue-600 shadow-md bg-blue-50/20 border-blue-200" : tier.color
                  }`}
                >
                  <div className="text-left">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-slate-900 block">{tier.name}</span>
                      {tier.active && <span className="px-1.5 py-0.5 bg-blue-600 text-white font-black text-[8px] rounded-sm uppercase">Active</span>}
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold block">{tier.points}</span>
                  </div>

                  <ul className="space-y-1 text-left flex-1">
                    {tier.perks.map((p, idx) => (
                      <li key={idx} className="text-[10px] font-semibold text-slate-600 flex items-start gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Affiliate Center content */}
      {activeTab === "affiliate" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Stats Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs text-left">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Klik Link Afiliasi</span>
              <span className="text-2xl font-black text-slate-950 block mt-1">{affiliateStats.clicks} klik</span>
              <span className="text-[9px] text-slate-400 font-extrabold mt-1 block">CTR Konversi: {affiliateStats.conversionRate}%</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs text-left">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Pesanan Terjual</span>
              <span className="text-2xl font-black text-slate-950 block mt-1">{affiliateStats.salesCount} Penjualan</span>
              <span className="text-[9px] text-emerald-600 font-extrabold mt-1 block">ROI Sukses 100%</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs text-left">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Komisi Belum Cair</span>
              <span className="text-2xl font-black text-blue-600 block mt-1">Rp{affiliateStats.pendingClearance.toLocaleString("id-ID")}</span>
              <button
                id="aff-withdraw-btn"
                onClick={handleWithdrawCommission}
                disabled={affiliateStats.pendingClearance <= 0}
                className="text-[9px] bg-blue-50 text-blue-700 hover:bg-blue-100 font-black px-2 py-1 rounded-md border border-blue-200 mt-2 block w-full text-center cursor-pointer transition disabled:opacity-50"
              >
                Cairkan ke Saldo Wallet
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs text-left">
              <span className="text-[10px] text-slate-400 uppercase font-black block">Total Cair Komisi</span>
              <span className="text-2xl font-black text-emerald-600 block mt-1">Rp{affiliateStats.withdrawn.toLocaleString("id-ID")}</span>
              <span className="text-[9px] text-slate-400 font-extrabold mt-1 block">Telah ditransfer via Midtrans</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Link Generator Box */}
            <div className="lg:col-span-2 p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
              <h3 className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                <Link2 className="w-5 h-5 text-blue-600" />
                <span>Link Generator Produk Afiliasi</span>
              </h3>
              
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Pilih Produk Untuk Dipromosikan:</label>
                  <select
                    id="aff-product-select"
                    value={selectedProductId}
                    onChange={(e) => setSelectedProductId(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (Harga: Rp{p.discountedPrice.toLocaleString("id-ID")} - Komisi: 10%)
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  id="generate-link-btn"
                  onClick={handleGenerateLink}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer"
                >
                  Generate Link Afiliasi
                </button>

                {generatedLink && (
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/60 space-y-2.5 text-left">
                    <span className="text-[9px] font-black uppercase text-slate-400">Tautan Afiliasi Unik Anda:</span>
                    <input
                      id="generated-aff-link-input"
                      type="text"
                      readOnly
                      value={generatedLink}
                      className="w-full text-xs font-semibold bg-white border border-slate-200 p-2.5 rounded-xl select-all"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(generatedLink);
                          alert("Link berhasil disalin!");
                        }}
                        className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 text-[10px] font-black rounded-lg transition"
                      >
                        Salin Tautan
                      </button>
                      <button
                        onClick={() => alert("Simulasi: Mengunduh QR Code Promosi unik Anda...")}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-black rounded-lg border border-slate-200 transition flex items-center space-x-1"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Simpan QR</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Banner Download Mockups */}
            <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4 text-left">
              <h3 className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                <Download className="w-5 h-5 text-blue-600" />
                <span>Unduh Banner Promosi</span>
              </h3>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Gunakan materi promosi berkualitas tinggi di Instagram, TikTok, Facebook, dan WhatsApp untuk meningkatkan penjualan Anda.
              </p>

              <div className="space-y-3">
                {[
                  { name: "Banner Horizontal (728x90) Kopi", size: "JPEG (45kb)" },
                  { name: "Banner Square Instagram (1080x1080) Batik", size: "PNG (120kb)" },
                  { name: "Story Template Video (1080x1920) UMKM", size: "MP4 (1.5mb)" }
                ].map((ban, idx) => (
                  <div key={idx} className="p-3 border border-slate-100 bg-slate-50 rounded-xl flex items-center justify-between gap-2.5">
                    <div>
                      <p className="text-xs font-bold text-slate-900 truncate max-w-[150px]">{ban.name}</p>
                      <p className="text-[9px] text-slate-400 font-semibold">{ban.size}</p>
                    </div>
                    <button
                      onClick={() => alert(`Mengunduh materi promosi: "${ban.name}"`)}
                      className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition"
                      title="Download Asset"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Referral Ecosystem tab content */}
      {activeTab === "referral" && (
        <div className="space-y-8 animate-fadeIn">
          {/* Referral Intro banner */}
          <div className="p-6 bg-slate-900 border border-slate-800 text-white rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2 text-left">
              <h3 className="text-lg font-black">Program Kemitraan Multi-Segmen</h3>
              <p className="text-xs text-slate-400 font-semibold max-w-xl leading-relaxed">
                Referral di FasStore dirancang unik untuk merangkul berbagai pihak mulai dari individu, desa mandiri, organisasi UMKM, hingga entitas pemerintahan agar saling bersinergi memajukan digitalisasi ekonomi nasional.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2">
              <span className="px-3 py-1.5 bg-blue-600 text-white text-xs font-black rounded-xl uppercase tracking-wider">Komisi 2.5%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Referral Generator */}
            <div className="lg:col-span-2 p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
              <h3 className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                <Share2 className="w-5 h-5 text-blue-600" />
                <span>Buat Link Kemitraan Kategori Spesifik</span>
              </h3>

              <form onSubmit={handleGenerateReferral} className="space-y-4 text-left">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Pilih Segmen Mitra:</label>
                  <select
                    id="referral-type-select"
                    value={referralType}
                    onChange={(e) => setReferralType(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                  >
                    <option value="Buyer">Referral Buyer (Rujukan Konsumen Belanja)</option>
                    <option value="Seller">Referral Seller (Rujukan UMKM Baru Berjualan)</option>
                    <option value="UMKM">Referral UMKM (Kelompok Usaha Bersama)</option>
                    <option value="Desa">Referral Desa (Digitalisasi BUMDes Mandiri)</option>
                    <option value="Pemerintah">Referral Pemerintah (Bantuan Sosial Digital)</option>
                    <option value="Influencer">Referral Influencer / Content Creator</option>
                    <option value="Affiliate">Referral Affiliate Master Partner</option>
                  </select>
                </div>

                <button
                  id="generate-referral-btn"
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer"
                >
                  Dapatkan Kode Referral
                </button>
              </form>

              {referralSuccess && (
                <div className="p-4 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-2xl text-xs space-y-2.5 leading-relaxed font-semibold">
                  <p>{referralMessage}</p>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(referralType === "Buyer" ? "REFBUY-FAS-9921" : "REFSEL-UMKM-1029");
                      alert("Kode referral berhasil disalin!");
                    }}
                    className="px-3 py-1 bg-emerald-600 text-white hover:bg-emerald-700 text-[10px] font-black rounded-lg transition"
                  >
                    Salin Kode Referral
                  </button>
                </div>
              )}
            </div>

            {/* Compensation matrix card */}
            <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4 text-left">
              <h3 className="font-black text-slate-950 text-sm flex items-center gap-1.5">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span>Matriks Insentif Rujukan</span>
              </h3>

              <div className="space-y-3">
                {[
                  { segment: "Rujukan Buyer", reward: "Rp10.000 / pendaftaran + 1% transaksi" },
                  { segment: "BUMDes / Desa Mandiri", reward: "Rp250.000 / desa go digital" },
                  { segment: "Pemerintah / Bansos", reward: "Bebas PPN & Biaya Admin untuk rujukan" },
                  { segment: "Influencer Affiliate", reward: "Komisi premium flat 5% per checkout" }
                ].map((mat, idx) => (
                  <div key={idx} className="p-3 border border-slate-100 bg-slate-50 rounded-xl space-y-0.5">
                    <p className="text-xs font-extrabold text-slate-900">{mat.segment}</p>
                    <p className="text-[10px] text-blue-600 font-bold">{mat.reward}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

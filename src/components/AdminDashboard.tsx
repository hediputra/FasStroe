import React, { useState } from "react";
import { 
  Shield, Users, ShoppingBag, DollarSign, Settings, Percent, Layers, Globe, Mail, MessageSquare, 
  Trash2, Plus, Edit3, CheckCircle, Smartphone, Truck, ShieldAlert, FileText, FileSpreadsheet, Eye
} from "lucide-react";
import { SellerStore, Product, Article, AuditLog, User, UserRole } from "../types";

interface AdminDashboardProps {
  stores: SellerStore[];
  onVerifyStore: (storeId: string) => void;
  products: Product[];
  articles: Article[];
  onAddArticle: (article: Article) => void;
  onDeleteArticle: (articleId: string) => void;
  auditLogs: AuditLog[];
  onAddAuditLog: (action: string, details: string) => void;
  usersList: User[];
  onUpdateUserRole: (userId: string, role: UserRole) => void;
}

export default function AdminDashboard({
  stores,
  onVerifyStore,
  products,
  articles,
  onAddArticle,
  onDeleteArticle,
  auditLogs,
  onAddAuditLog,
  usersList,
  onUpdateUserRole,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("monetization");

  // Category Commission configurations state
  const [commisions, setCommissions] = useState<Record<string, number>>({
    "Makanan": 2.0,
    "Minuman": 2.5,
    "Fashion": 3.0,
    "Kerajinan": 1.5,
    "Kesehatan": 2.0,
    "Rumah Tangga": 2.5,
    "Digital Product": 5.0,
    "Template Website": 6.0
  });

  const [editCategory, setEditCategory] = useState("");
  const [editRate, setEditRate] = useState("");

  // Payment Providers, shipping partners state
  const [paymentProvider, setPaymentProvider] = useState("Midtrans");
  const [shippingProvider, setShippingProvider] = useState("Biteship API");
  const [waNotifyEnabled, setWaNotifyEnabled] = useState(true);
  const [taxRate, setTaxRate] = useState("11");

  // CMS Article addition state
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("FasStore Official");
  const [newCategory, setNewCategory] = useState<"Tips UMKM" | "Digital Marketing" | "Bisnis" | "Inspirasi" | "Teknologi">("Tips UMKM");
  const [newContent, setNewContent] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&auto=format&fit=crop&q=80");

  const handleUpdateCommission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCategory || !editRate) return;
    setCommissions(prev => ({
      ...prev,
      [editCategory]: parseFloat(editRate)
    }));
    alert(`Sukses mengubah tarif komisi kategori "${editCategory}" menjadi ${editRate}%!`);
    setEditCategory("");
    setEditRate("");
  };

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newArt: Article = {
      id: `art-user-${Date.now()}`,
      title: newTitle,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      category: newCategory,
      summary: newContent.substring(0, 120) + "...",
      content: newContent,
      imageUrl: newImageUrl,
      author: newAuthor,
      date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      readTime: "3 min baca"
    };

    onAddArticle(newArt);
    // clear fields
    setNewTitle("");
    setNewContent("");
    alert(`Artikel edukasi UMKM "${newArt.title}" berhasil dipublikasikan di blog!`);
  };

  // Simulated metrics
  const totalGmv = products.reduce((acc, p) => acc + (p.salesCount * p.discountedPrice), 0);
  const totalCommissionRevenue = totalGmv * 0.025; // 2.5% platform revenue
  const membershipRevenue = 15400000; // Rp15.400.000 (simulated)
  const platformEarnings = totalCommissionRevenue + membershipRevenue;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      <div className="flex flex-col lg:flex-row gap-8 text-left">
        
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 bg-slate-900 text-slate-300 rounded-3xl p-5 border border-slate-800 shrink-0 self-start">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80 mb-6 space-y-1">
            <h4 className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Super Administrator</h4>
            <h3 className="font-extrabold text-white text-xs">PT Fas Technology Solutions</h3>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "monetization", label: "Laporan Monetisasi", icon: DollarSign },
              { id: "commissions", label: "Skema Komisi", icon: Percent },
              { id: "sellers", label: "Verifikasi Seller", icon: Users },
              { id: "cms", label: "Kelola Blog (CMS)", icon: FileText },
              { id: "settings", label: "Settings Integrasi", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  id={`admin-tab-btn-${item.id}`}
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

        {/* Content Area */}
        <main className="flex-1 space-y-6">
          
          {/* MONETIZATION REPORT */}
          {activeTab === "monetization" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Dashboard Monetisasi Platform</h1>
                <p className="text-xs text-slate-500 font-semibold">Tinjau pendapatan total platform dari Komisi Marketplace, Subskripsi Membership, dan Fas Ads.</p>
              </div>

              {/* Financial blocks */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">Total Pendapatan Platform</span>
                  <span className="text-2xl font-black text-blue-600 mt-1 block">Rp{platformEarnings.toLocaleString("id-ID")}</span>
                  <span className="text-[9px] text-emerald-600 font-extrabold mt-1 block">▲ 15.4% vs Bulan Lalu</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">Komisi Transaksi Selesai</span>
                  <span className="text-2xl font-black text-slate-900 mt-1 block">Rp{totalCommissionRevenue.toLocaleString("id-ID")}</span>
                  <span className="text-[9px] text-slate-400 font-bold mt-1 block">Dari volume GMV Rp{totalGmv.toLocaleString("id-ID")}</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs">
                  <span className="text-[10px] text-slate-400 uppercase font-black block">Subskripsi Membership</span>
                  <span className="text-2xl font-black text-slate-900 mt-1 block">Rp{membershipRevenue.toLocaleString("id-ID")}</span>
                  <span className="text-[9px] text-slate-400 font-bold mt-1 block">142 Merchant Premium Aktif</span>
                </div>
              </div>

              {/* Subscriptions stats */}
              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900">Pembagian Pengguna Seller Membership</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-600">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Free Tier</p>
                    <p className="text-sm font-black text-slate-900 mt-1">1,029 Seller</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Starter Tier</p>
                    <p className="text-sm font-black text-blue-600 mt-1">88 Seller</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Business Tier</p>
                    <p className="text-sm font-black text-purple-600 mt-1">45 Seller</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-slate-400 text-[10px] uppercase font-black">Enterprise Tier</p>
                    <p className="text-sm font-black text-cyan-600 mt-1">9 Seller</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* COMMISSION SCHEME TAB */}
          {activeTab === "commissions" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Skema Komisi Marketplace</h1>
                <p className="text-xs text-slate-500 font-semibold">Tentukan persentase potongan komisi platform untuk setiap kategori produk yang selesai ditransaksikan.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Edit form */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs text-left space-y-4">
                  <h3 className="font-extrabold text-slate-950 text-sm">Sesuaikan Komisi</h3>
                  <form onSubmit={handleUpdateCommission} className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Kategori Produk:</label>
                      <select 
                        value={editCategory} 
                        onChange={(e) => setEditCategory(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                        required
                      >
                        <option value="">-- Pilih Kategori --</option>
                        {Object.keys(commisions).map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Tarif Baru (%):</label>
                      <input 
                        type="number" 
                        step="0.1" 
                        min="0" 
                        max="20"
                        placeholder="Contoh: 3.5"
                        value={editRate}
                        onChange={(e) => setEditRate(e.target.value)}
                        className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 p-2.5 rounded-xl"
                        required
                      />
                    </div>

                    <button type="submit" className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer">
                      Simpan Tarif Komisi
                    </button>
                  </form>
                </div>

                {/* Rates list */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs md:col-span-2 space-y-4 text-left">
                  <h3 className="font-extrabold text-slate-950 text-sm">Tarif Aktif Saat Ini</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(commisions).map(([cat, rate]) => (
                      <div key={cat} className="p-3 border border-slate-100 bg-slate-50 rounded-xl flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-800">{cat}</span>
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-black text-xs rounded-lg border border-blue-100">
                          {rate}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SELLER VERIFICATION */}
          {activeTab === "sellers" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Verifikasi & Keanggotaan Seller</h1>
                <p className="text-xs text-slate-500 font-semibold">Tinjau legalitas badan usaha UMKM, berikan status verified, dan monitor keanggotaan paket merchant.</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-3xs">
                <table className="w-full text-xs text-slate-700 border-collapse text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400">
                    <tr>
                      <th className="p-4">Nama Toko / Owner</th>
                      <th className="p-4">Deskripsi Bisnis</th>
                      <th className="p-4">Kemitraan</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stores.map((st) => (
                      <tr key={st.id} className="border-b border-slate-50 hover:bg-slate-50/20">
                        <td className="p-4">
                          <p className="font-bold text-slate-950">{st.name}</p>
                          <p className="text-[10px] text-slate-400 font-semibold">{st.address}</p>
                        </td>
                        <td className="p-4 font-semibold text-slate-500 max-w-xs truncate">{st.about}</td>
                        <td className="p-4">
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-100 text-[9px] font-black rounded-md uppercase">
                            UMKM Binaan
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                            st.isVerified ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                          }`}>
                            {st.isVerified ? "Verified Official" : "Menunggu Verifikasi"}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {!st.isVerified && (
                            <button
                              id={`verify-store-btn-${st.id}`}
                              onClick={() => {
                                onVerifyStore(st.id);
                                alert(`Toko "${st.name}" berhasil diverifikasi dan mendapatkan lencana Official!`);
                              }}
                              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded-lg transition"
                            >
                              Verifikasi Toko
                            </button>
                          )}
                          {st.isVerified && (
                            <span className="text-[10px] text-slate-400 italic font-semibold">Telah Terverifikasi</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* CMS MANAGEMENT */}
          {activeTab === "cms" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-black text-slate-900">Kelola Blog Edukasi UMKM (CMS)</h1>
                  <p className="text-xs text-slate-500 font-semibold">Terbitkan panduan, tips bisnis, kisah sukses go digital, dan konten peningkatan omset UMKM.</p>
                </div>
              </div>

              {/* Form creation */}
              <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl text-left space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm">Terbitkan Artikel Baru</h3>
                <form onSubmit={handleCreateArticle} className="space-y-3.5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Judul Artikel:</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Rahasia Bisnis Kuliner Laris di TikTok"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Kategori Artikel:</label>
                      <select 
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value as any)}
                        className="w-full text-xs font-bold border border-slate-200 bg-white p-2.5 rounded-xl"
                      >
                        <option value="Tips UMKM">Tips UMKM</option>
                        <option value="Digital Marketing">Digital Marketing</option>
                        <option value="Bisnis">Bisnis</option>
                        <option value="Inspirasi">Inspirasi</option>
                        <option value="Teknologi">Teknologi</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Isi / Content Konten:</label>
                    <textarea 
                      rows={5}
                      placeholder="Masukkan narasi lengkap artikel edukasi..."
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 bg-white p-2.5 rounded-xl"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2.5">
                    <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer">
                      Terbitkan Artikel
                    </button>
                  </div>
                </form>
              </div>

              {/* Articles table list */}
              <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-3xs">
                <table className="w-full text-xs text-slate-700 border-collapse text-left">
                  <thead className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase font-black text-slate-400">
                    <tr>
                      <th className="p-4">Judul Artikel</th>
                      <th className="p-4">Kategori</th>
                      <th className="p-4">Tanggal Terbit</th>
                      <th className="p-4">Views</th>
                      <th className="p-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {articles.map((art) => (
                      <tr key={art.id} className="border-b border-slate-50 hover:bg-slate-50/20">
                        <td className="p-4 font-bold text-slate-900 truncate max-w-xs">{art.title}</td>
                        <td className="p-4 font-bold text-slate-500">{art.category}</td>
                        <td className="p-4 font-semibold text-slate-400">{art.date}</td>
                        <td className="p-4 font-black text-slate-800">{art.readTime}</td>
                        <td className="p-4 text-right">
                          <button
                            id={`delete-article-btn-${art.id}`}
                            onClick={() => {
                              if (confirm("Hapus artikel ini?")) onDeleteArticle(art.id);
                            }}
                            className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SETTINGS AND INTEGRATION */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900">Settings & Integrasi Platform</h1>
                <p className="text-xs text-slate-500 font-semibold">Ubah setelan payment gateway Midtrans/Xendit, kurir logistik, WhatsApp API, pajak, dan sitemap.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                {/* Payment Gateway router config */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                    <Smartphone className="w-5 h-5 text-blue-600" />
                    <span>Payment Gateway Router</span>
                  </h3>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Penyedia Layanan Aktif:</label>
                    <select 
                      value={paymentProvider}
                      onChange={(e) => setPaymentProvider(e.target.value)}
                      className="w-full text-xs font-bold border border-slate-200 bg-slate-50 p-2.5 rounded-xl"
                    >
                      <option>Midtrans Snap API (IDR)</option>
                      <option>Xendit Payment Router</option>
                      <option>DOKU Merchant Integration</option>
                      <option>Stripe Connect Global</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                    Setiap pembayaran pembeli akan didepositkan ke escrow account terintegrasi sebelum dilepas ke saldo merchant masing-masing.
                  </p>
                </div>

                {/* Shipping partners */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4">
                  <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                    <Truck className="w-5 h-5 text-blue-600" />
                    <span>Logistik & Kurir Pintar (Biteship)</span>
                  </h3>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Sistem Kalkulasi Tarif:</label>
                    <select 
                      value={shippingProvider}
                      onChange={(e) => setShippingProvider(e.target.value)}
                      className="w-full text-xs font-bold border border-slate-200 bg-slate-50 p-2.5 rounded-xl"
                    >
                      <option>Biteship API (J&T, JNE, SiCepat, GoSend)</option>
                      <option>RajaOngkir Pro API</option>
                      <option>KiriminaJa Logistik</option>
                    </select>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
                    Kalkulasi bobot barang pengiriman fisik dan estimasi waktu kirim langsung dari alamat toko merchant menuju alamat pembeli secara real-time.
                  </p>
                </div>

                {/* WA SMTP & API gateway configurations */}
                <div className="p-6 bg-white border border-slate-100 rounded-3xl shadow-2xs space-y-4 col-span-1 md:col-span-2">
                  <h3 className="font-extrabold text-slate-950 text-sm flex items-center gap-1.5">
                    <Mail className="w-5 h-5 text-blue-600" />
                    <span>Notifikasi & WhatsApp API Gateway</span>
                  </h3>
                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-md">
                      Kirimkan invoice belanja pembeli, nomor resi pengiriman, serta alert keamanan login 2FA via WhatsApp dan Email secara otomatis menggunakan server SMTP dan API Fazz.
                    </p>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={waNotifyEnabled} 
                        onChange={() => setWaNotifyEnabled(!waNotifyEnabled)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

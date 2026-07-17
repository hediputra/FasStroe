import React from "react";
import { Ticket, Percent, Sparkles, ShieldCheck, HelpCircle, Gift } from "lucide-react";
import { vouchers } from "../mockData";

interface PromoPageProps {
  onClaimVoucher: (code: string) => void;
}

export default function PromoPage({ onClaimVoucher }: PromoPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-left space-y-10 animate-fadeIn">
      
      {/* Promo banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-3xl p-8 text-white relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-3 max-w-xl">
          <span className="px-2.5 py-1 bg-blue-500 text-white font-black text-[10px] rounded-md uppercase tracking-wider">Flash Promo</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
            Pesta Voucher UMKM Merdeka Digital!
          </h1>
          <p className="text-xs sm:text-sm text-blue-200 leading-relaxed font-semibold">
            Dapatkan subsidi potongan ongkir dan diskon langsung hingga Rp15.000 untuk pembelian kopi, batik, dan kuliner khas nusantara pilihan Anda hari ini.
          </p>
        </div>
        <div className="shrink-0 flex items-center justify-center p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
          <Gift className="w-16 h-16 text-yellow-400" />
        </div>
      </div>

      {/* Coupon claims grid */}
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-1.5">
            <Ticket className="w-6 h-6 text-blue-600" />
            <span>Kupon & Voucher Belanja Aktif</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold mt-1">Gunakan kode kupon di bawah ini saat checkout untuk menikmati potongan harga menarik.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vouchers.map((voucher) => (
            <div 
              key={voucher.code} 
              className="border border-slate-100 rounded-2xl bg-white overflow-hidden shadow-xs hover:shadow-lg transition flex justify-between items-stretch"
            >
              {/* Left coupon chunk */}
              <div className="p-5 flex-1 space-y-2.5 text-left flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="px-2 py-0.5 bg-blue-50 text-blue-700 font-black text-[9px] rounded-md tracking-wider uppercase border border-blue-100 inline-block">
                    {voucher.type === "fixed" ? "Cashback Rupiah" : voucher.type === "percent" ? "Diskon Persen" : "Bebas Ongkir"}
                  </span>
                  <h3 className="font-extrabold text-slate-950 text-sm line-clamp-1">
                    Diskon {voucher.type === "percent" ? `${voucher.discountValue}%` : `Rp${voucher.discountValue.toLocaleString("id-ID")}`}
                  </h3>
                  <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                    Min. Pembelanjaan Rp{voucher.minPurchase.toLocaleString("id-ID")}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 bg-slate-100 border border-slate-200 text-slate-800 font-mono font-bold text-xs rounded-lg select-all">
                    {voucher.code}
                  </span>
                  <button
                    id={`claim-voucher-${voucher.code}`}
                    onClick={() => {
                      onClaimVoucher(voucher.code);
                      alert(`Voucher "${voucher.code}" berhasil disalin! Kode siap digunakan.`);
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded-lg transition cursor-pointer"
                  >
                    Klaim Kupon
                  </button>
                </div>
              </div>

              {/* Right decorative ticket dash */}
              <div className="w-12 bg-slate-50 border-l border-dashed border-slate-200 flex flex-col items-center justify-center p-2.5 relative">
                {/* circle notches */}
                <div className="absolute top-0 left-0 w-4 h-2 bg-white rounded-b-full border-b border-slate-200 -translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-4 h-2 bg-white rounded-t-full border-t border-slate-200 -translate-x-1/2"></div>
                <span className="text-[9px] font-black text-slate-400 rotate-90 tracking-widest uppercase">
                  VOUCHER
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

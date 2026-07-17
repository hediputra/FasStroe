import React, { useState } from "react";
import { ShoppingCart, Trash2, Heart, ArrowRight, Tag, HelpCircle, Ticket } from "lucide-react";
import { CartItem, Voucher } from "../types";
import { vouchers } from "../mockData";

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQty: (productId: string, variation: string, qty: number) => void;
  onRemoveItem: (productId: string, variation: string) => void;
  onNavigateToView: (view: string) => void;
  onInitiateCheckout: (appliedVoucher: Voucher | null) => void;
}

export default function CartPage({
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onNavigateToView,
  onInitiateCheckout,
}: CartPageProps) {
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<Voucher | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.discountedPrice * item.quantity), 0);

  const handleApplyVoucher = (code: string) => {
    const vc = vouchers.find(v => v.code.toLowerCase() === code.trim().toLowerCase());
    if (vc) {
      setAppliedVoucher(vc);
      setPromoCodeInput("");
      alert(`Voucher "${vc.code}" sukses digunakan! Anda hemat Rp${vc.discountValue.toLocaleString("id-ID")}`);
    } else {
      alert("Kode voucher tidak ditemukan atau telah kedaluwarsa.");
    }
  };

  const discountAmount = appliedVoucher ? appliedVoucher.discountValue : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fadeIn">
      <h1 className="text-2xl font-black text-slate-900 mb-6 flex items-center space-x-2.5">
        <ShoppingCart className="w-6 h-6 text-blue-600" />
        <span>Keranjang Belanja Saya ({cartItems.length})</span>
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-16 p-8 border border-slate-100 bg-white rounded-3xl space-y-4">
          <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto" />
          <h3 className="font-extrabold text-slate-900 text-lg">Keranjang Belanja Kosong</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">Anda belum menambahkan produk UMKM ke keranjang belanja Anda. Mari dukung produk lokal asli Indonesia sekarang!</p>
          <button
            id="cart-shop-now-btn"
            onClick={() => onNavigateToView("catalog")}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
          >
            Mulai Belanja Produk Lokal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart Items */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <div 
                key={`${item.product.id}-${item.selectedVariation}`}
                className="p-4 sm:p-5 bg-white border border-slate-100 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-3xs"
              >
                <div className="flex items-center space-x-4">
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name} 
                    className="w-16 h-16 rounded-xl object-cover bg-slate-50 border border-slate-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest">{item.product.storeName}</span>
                    <h3 className="font-bold text-slate-950 text-xs sm:text-sm line-clamp-1">{item.product.name}</h3>
                    <p className="text-xs text-slate-400 font-bold">Variasi: {item.selectedVariation}</p>
                    <p className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Rp{item.product.discountedPrice.toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>

                {/* Qty Adjustment Row */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-4 border-t sm:border-t-0 pt-3 sm:pt-0">
                  <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
                    <button
                      id={`cart-decrement-${item.product.id}`}
                      onClick={() => onUpdateQty(item.product.id, item.selectedVariation, Math.max(1, item.quantity - 1))}
                      className="w-7 h-7 font-black flex items-center justify-center hover:bg-white rounded-md transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-slate-800">{item.quantity}</span>
                    <button
                      id={`cart-increment-${item.product.id}`}
                      onClick={() => onUpdateQty(item.product.id, item.selectedVariation, Math.min(item.product.stock, item.quantity + 1))}
                      className="w-7 h-7 font-black flex items-center justify-center hover:bg-white rounded-md transition"
                    >
                      +
                    </button>
                  </div>

                  <button
                    id={`cart-delete-${item.product.id}`}
                    onClick={() => onRemoveItem(item.product.id, item.selectedVariation)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition"
                    title="Hapus dari keranjang"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Checkout Summary */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Promo / Voucher applying widget */}
            <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-3">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Ticket className="w-4 h-4 text-blue-600" />
                <span>Gunakan Voucher Belanja</span>
              </h3>
              
              <div className="flex gap-2">
                <input
                  id="cart-promo-input"
                  type="text"
                  placeholder="Kode Promo (e.g. UMKMDIGITAL)"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  className="flex-1 text-xs border border-slate-200 rounded-xl px-3 py-2 focus:ring-blue-500 bg-slate-50 font-semibold"
                />
                <button
                  id="cart-promo-apply-btn"
                  onClick={() => handleApplyVoucher(promoCodeInput)}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition cursor-pointer"
                >
                  Gunakan
                </button>
              </div>

              {/* Predefined Vouchers Quick Selector */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] text-slate-400 font-black uppercase">Promo Tersedia Klik di Sini:</span>
                <div className="flex flex-wrap gap-1.5">
                  {vouchers.map((v) => (
                    <button
                      id={`quick-voucher-${v.code}`}
                      key={v.code}
                      onClick={() => handleApplyVoucher(v.code)}
                      className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-100 text-blue-600 font-bold text-[10px] rounded-md transition cursor-pointer"
                    >
                      {v.code}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price breakdown */}
            <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-3">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Ringkasan Belanja</h3>
              
              <div className="space-y-2 text-xs border-b border-slate-50 pb-3">
                <div className="flex justify-between font-semibold text-slate-600">
                  <span>Subtotal Belanja</span>
                  <span>Rp{subtotal.toLocaleString("id-ID")}</span>
                </div>
                {appliedVoucher && (
                  <div className="flex justify-between font-bold text-rose-600">
                    <span>Diskon Voucher ({appliedVoucher.code})</span>
                    <span>-Rp{discountAmount.toLocaleString("id-ID")}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-slate-600">
                  <span>Biaya Ongkir Estimasi</span>
                  <span>Tentukan di Checkout</span>
                </div>
              </div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-xs font-black text-slate-900 uppercase">Total Belanja:</span>
                <span className="text-lg font-black text-slate-900">
                  Rp{finalTotal.toLocaleString("id-ID")}
                </span>
              </div>

              <button
                id="cart-checkout-btn"
                onClick={() => onInitiateCheckout(appliedVoucher)}
                className="w-full mt-2 p-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Lanjut Ke Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}

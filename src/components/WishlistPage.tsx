import React from "react";
import { Heart, ShoppingCart, Star, Trash2 } from "lucide-react";
import { Product } from "../types";

interface WishlistPageProps {
  wishlistedProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product, variation: string, qty: number) => void;
  onNavigateToView: (view: string) => void;
}

export default function WishlistPage({
  wishlistedProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onNavigateToView,
}: WishlistPageProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fadeIn">
      <h1 className="text-2xl font-black text-slate-900 mb-6 flex items-center space-x-2.5">
        <Heart className="w-6 h-6 text-rose-500 fill-current" />
        <span>Produk Favorit Saya ({wishlistedProducts.length})</span>
      </h1>

      {wishlistedProducts.length === 0 ? (
        <div className="text-center py-16 p-8 border border-slate-100 bg-white rounded-3xl space-y-4">
          <Heart className="w-16 h-16 text-slate-300 mx-auto" />
          <h3 className="font-extrabold text-slate-900 text-lg">Favorit Masih Kosong</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">Anda belum menambahkan produk UMKM kesukaan Anda ke daftar favorit. Yuk jelajahi produk lokal terbaik sekarang!</p>
          <button
            id="wish-shop-now-btn"
            onClick={() => onNavigateToView("catalog")}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
          >
            Jelajahi Produk Lokal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistedProducts.map((p) => (
            <div 
              key={p.id} 
              className="bg-white border border-slate-100/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg transition duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-square bg-slate-50 overflow-hidden">
                <img 
                  src={p.imageUrl} 
                  alt={p.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button
                  id={`remove-wishlist-p-${p.id}`}
                  onClick={() => onRemoveFromWishlist(p)}
                  className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-xs text-rose-600 hover:text-rose-700 rounded-full shadow-xs cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-3 text-left">
                <div className="space-y-1">
                  <span className="text-[10px] text-blue-600 font-extrabold uppercase">{p.storeName}</span>
                  <h3 className="font-bold text-slate-950 text-xs sm:text-sm line-clamp-1">{p.name}</h3>
                  <div className="flex items-center text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-[11px] text-slate-500 font-bold ml-1">{p.rating.toFixed(1)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                  <span className="font-extrabold text-xs sm:text-sm text-slate-900">
                    Rp{p.discountedPrice.toLocaleString("id-ID")}
                  </span>
                  
                  <button
                    id={`wish-add-to-cart-${p.id}`}
                    onClick={() => {
                      onAddToCart(p, p.variations[0] || "Standard", 1);
                      alert("Dimasukkan ke keranjang belanja!");
                    }}
                    className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition cursor-pointer"
                    title="Tambah ke Keranjang"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

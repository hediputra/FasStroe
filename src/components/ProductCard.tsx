import React, { useState } from "react";
import { Star, Eye, Heart, ShoppingCart, Check, ShieldAlert, Scale } from "lucide-react";
import { Product } from "../types";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  onAddToCart: (product: Product, variation: string) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onViewDetails: (product: Product) => void;
  onToggleCompare?: (product: Product) => void;
  isComparing?: boolean;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  onViewDetails,
  onToggleCompare,
  isComparing = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [wishlistRipples, setWishlistRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [cartRipples, setCartRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isWishlistPop, setIsWishlistPop] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    // Create ripple effect
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setCartRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setCartRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    onAddToCart(product, product.variations[0] || "Standard");
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    // Create ripple effect
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newRipple = { id: Date.now(), x, y };
    setWishlistRipples((prev) => [...prev, newRipple]);
    setTimeout(() => {
      setWishlistRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);

    // Trigger icon bounce/pop
    setIsWishlistPop(true);
    setTimeout(() => setIsWishlistPop(false), 400);

    onAddToWishlist(product);
  };

  return (
    <div
      className="group relative bg-white rounded-2xl border border-slate-100/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(product)}
    >
      {/* Badges Overlay */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isOfficial && (
          <span className="px-2.5 py-1 text-[9px] font-bold bg-primary text-white rounded-md tracking-wider uppercase shadow-sm">
            Official Store
          </span>
        )}
        {product.isUmkm && (
          <span className="px-2.5 py-1 text-[9px] font-bold bg-emerald-600 text-white rounded-md tracking-wider uppercase shadow-sm">
            UMKM Pilihan
          </span>
        )}
        {product.isFreeShipping && (
          <span className="px-2.5 py-1 text-[9px] font-bold bg-primary-extralight text-primary rounded-md tracking-wider uppercase border border-primary-light/25">
            Gratis Ongkir
          </span>
        )}
      </div>

      {/* Wishlist Button Overlay */}
      <motion.button
        id={`wishlist-btn-${product.id}`}
        onClick={handleWishlistClick}
        whileTap={{ scale: 0.9 }}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full border shadow-sm transition overflow-hidden ${
          isWishlisted
            ? "bg-rose-50 border-rose-200 text-rose-500"
            : "bg-white/80 border-slate-100 text-slate-400 hover:text-rose-500 hover:bg-white"
        }`}
      >
        {/* Ripples */}
        {wishlistRipples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ width: 0, height: 0, opacity: 0.6 }}
            animate={{ width: 60, height: 60, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute bg-rose-400/35 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
          />
        ))}

        <motion.div
          animate={isWishlistPop ? { scale: [1, 1.4, 0.85, 1.1, 1] } : {}}
          transition={{ duration: 0.4 }}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
        </motion.div>
      </motion.button>

      {/* Compare Button Overlay */}
      {onToggleCompare && (
        <motion.button
          id={`compare-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare(product);
          }}
          whileTap={{ scale: 0.9 }}
          className={`absolute top-[52px] right-3 z-10 p-2 rounded-full border shadow-sm transition ${
            isComparing
              ? "bg-blue-600 border-blue-500 text-white"
              : "bg-white/80 border-slate-100 text-slate-400 hover:text-blue-600 hover:bg-white"
          }`}
          title={isComparing ? "Hapus dari perbandingan" : "Bandingkan produk ini"}
        >
          <Scale className="w-4 h-4" />
        </motion.button>
      )}

      {/* Image Container with Hover zoom */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick View and Cart overlay on desktop hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/30 backdrop-blur-xs flex items-center justify-center gap-2 transition-all">
            <button
              id={`quickview-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              className="p-3 bg-white hover:bg-slate-100 text-slate-800 rounded-full shadow-md transition-transform transform hover:scale-110"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
            <motion.button
              id={`quickadd-btn-${product.id}`}
              onClick={handleQuickAdd}
              disabled={product.stock <= 0}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-full shadow-md transition-all relative overflow-hidden text-white ${
                product.stock <= 0
                  ? "bg-slate-400 cursor-not-allowed"
                  : justAdded
                  ? "bg-emerald-500"
                  : "bg-primary hover:bg-primary-hover"
              }`}
              title={product.stock <= 0 ? "Stok Habis" : "Tambah ke Keranjang"}
            >
              {/* Ripples */}
              {cartRipples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ width: 0, height: 0, opacity: 0.6 }}
                  animate={{ width: 80, height: 80, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute bg-white/40 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                  }}
                />
              ))}

              <motion.div
                key={justAdded ? "checked" : "cart"}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {justAdded ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
              </motion.div>
            </motion.button>
          </div>
        )}
      </div>

      {/* Description Content */}
      <div className="p-4 flex flex-col flex-1 text-left justify-between">
        <div className="space-y-1.5">
          {/* Store name and Category */}
          <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            <span>{product.category}</span>
            <span>•</span>
            <span className="truncate hover:text-primary">{product.storeName}</span>
          </div>

          {/* Product Title */}
          <h3 className="font-semibold text-slate-800 text-sm line-clamp-2 h-10 group-hover:text-primary transition">
            {product.name}
          </h3>

          {/* Rating and Sales Counter */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current shrink-0" />
              <span className="text-xs font-bold text-slate-700 ml-1">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-xs text-slate-400">|</span>
            <span className="text-xs text-slate-500 font-medium">Terjual {product.salesCount}+</span>
          </div>
        </div>

        {/* Price Tag with discount */}
        <div className="pt-3 border-t border-slate-50 mt-3 flex flex-col justify-end">
          {product.discountPercent > 0 && (
            <div className="flex items-center space-x-1.5 mb-0.5">
              <span className="px-1.5 py-0.5 text-[9px] font-black bg-rose-100 text-rose-600 rounded-sm">
                {product.discountPercent}% OFF
              </span>
              <span className="text-[11px] text-slate-400 line-through">
                Rp{product.originalPrice.toLocaleString("id-ID")}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-base font-black text-slate-900">
              Rp{product.discountedPrice.toLocaleString("id-ID")}
            </span>
            
            {/* Stock indicator */}
            {product.stock <= 0 ? (
              <span className="text-[10px] text-rose-500 font-bold bg-rose-50 px-1.5 py-0.5 rounded-sm">Habis</span>
            ) : product.stock <= 5 ? (
              <span className="text-[10px] text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-sm">Sisa {product.stock}</span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

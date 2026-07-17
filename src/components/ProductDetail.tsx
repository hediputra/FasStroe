import React, { useState, useEffect } from "react";
import { 
  Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, 
  MessageSquare, ChevronLeft, Globe, Bot, ArrowLeft, RefreshCw, Send, Check
} from "lucide-react";
import { Product, Review, Question } from "../types";
import { getProductReviews, getProductQuestions } from "../mockData";
import { motion } from "motion/react";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, variation: string, qty: number) => void;
  onAddToWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onOpenChat: (product: Product) => void;
  buyerName: string;
}

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
  onAddToWishlist,
  isWishlisted,
  onOpenChat,
  buyerName,
}: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(product.imageUrl);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const [showZoom, setShowZoom] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const [selectedVariation, setSelectedVariation] = useState(product.variations[0] || "Standard");
  const [quantity, setQuantity] = useState(1);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [selectedCarrier, setSelectedCarrier] = useState("J&T Express");
  
  // AI Translation State
  const [descriptionHtml, setDescriptionHtml] = useState(product.description);
  const [currentLang, setCurrentLang] = useState<"id" | "en">("id");
  const [translating, setTranslating] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);

  useEffect(() => {
    setReviews(getProductReviews(product.id));
    setQuestions(getProductQuestions(product.id));
    setActiveImage(product.imageUrl);
    setSelectedVariation(product.variations[0] || "Standard");
    setQuantity(1);
    setDescriptionHtml(product.description);
    setCurrentLang("id");
  }, [product]);

  const handleTranslate = async () => {
    if (translating) return;
    const targetLang = currentLang === "id" ? "en" : "id";
    setTranslating(true);
    
    try {
      const response = await fetch("/api/gemini/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: currentLang === "id" ? product.description : product.description, // using base original always to avoid degradation
          targetLang: targetLang
        })
      });
      const data = await response.json();
      if (data.translatedText) {
        setDescriptionHtml(data.translatedText);
        setCurrentLang(targetLang);
      }
    } catch (error) {
      console.error("Translation failed:", error);
      // fallback translation
      if (targetLang === "en") {
        setDescriptionHtml(`[Translated to English] ${product.description}`);
      } else {
        setDescriptionHtml(product.description);
      }
      setCurrentLang(targetLang);
    } finally {
      setTranslating(false);
    }
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;

    const newQ: Question = {
      id: `q-${Date.now()}`,
      buyerName: buyerName,
      question: newQuestionText,
      date: "Hari Ini"
    };

    setQuestions((prev) => [newQ, ...prev]);
    setNewQuestionText("");

    // Simulate merchant answering after 2 seconds
    setTimeout(() => {
      setQuestions((prev) => 
        prev.map((q) => 
          q.id === newQ.id 
            ? { ...q, answer: "Halo Kak! Terima kasih telah bertanya. Tentu produk ini dijamin original 100% dan selalu ready dikirim ya Kak. Silakan langsung diorder!", answerDate: "Hari Ini" }
            : q
        )
      );
    }, 2500);
  };

  const [wishlistRipples, setWishlistRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [cartRipples, setCartRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isWishlistPop, setIsWishlistPop] = useState(false);

  const handleAddToCartClick = (e: React.MouseEvent<HTMLButtonElement>) => {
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

    onAddToCart(product, selectedVariation, quantity);
    setCartSuccess(true);
    setTimeout(() => setCartSuccess(false), 2000);
  };

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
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

  const getShippingCost = () => {
    switch (selectedCarrier) {
      case "J&T Express": return product.isFreeShipping ? 0 : 15000;
      case "JNE REG": return product.isFreeShipping ? 0 : 18000;
      case "SiCepat Gokil": return product.isFreeShipping ? 0 : 12000;
      case "Biteship Sameday": return 35000;
      default: return 0;
    }
  };

  const shippingCost = getShippingCost();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button and Navigation Breadcrumb */}
      <div className="flex items-center space-x-3 mb-6">
        <button
          id="detail-back-btn"
          onClick={onBack}
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-xs text-slate-400 font-bold">Marketplace</span>
        <span className="text-xs text-slate-300 font-bold">/</span>
        <span className="text-xs text-slate-400 font-bold">{product.category}</span>
        <span className="text-xs text-slate-300 font-bold">/</span>
        <span className="text-xs text-slate-700 font-bold truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        
        {/* Left column: Gallery Grid */}
        <div className="lg:col-span-5 space-y-4">
          <div 
            id="detail-main-image-zoom"
            onMouseEnter={() => setShowZoom(true)}
            onMouseLeave={() => setShowZoom(false)}
            onMouseMove={handleMouseMove}
            className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shadow-xs cursor-zoom-in"
          >
            <img 
              src={activeImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-75 ease-out select-none"
              style={{
                transform: showZoom ? "scale(2.2)" : "scale(1)",
                transformOrigin: showZoom ? `${zoomPos.x}% ${zoomPos.y}%` : "center",
              }}
              referrerPolicy="no-referrer"
            />
            {product.isOfficial && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white font-extrabold text-[10px] rounded-lg tracking-wider uppercase shadow-sm pointer-events-none z-10">
                Official Product
              </span>
            )}
            
            {/* Subtle floating helper overlay */}
            {!showZoom && (
              <div className="absolute bottom-3 right-3 bg-slate-900/70 backdrop-blur-xs text-white text-[9px] font-black uppercase px-2 py-1 rounded-md flex items-center gap-1 pointer-events-none tracking-wider select-none shadow-xs">
                <span>🔍 Hover untuk zoom detail UMKM</span>
              </div>
            )}
          </div>

          {/* Thumbnails row */}
          <div className="flex space-x-2.5 overflow-x-auto pb-1">
            {product.galleryUrls.map((url, idx) => (
              <button
                id={`thumb-btn-${idx}`}
                key={idx}
                onClick={() => setActiveImage(url)}
                className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                  activeImage === url ? "border-blue-600 shadow-sm" : "border-slate-100 hover:border-slate-300"
                }`}
              >
                <img 
                  src={url} 
                  alt="" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>
            ))}
          </div>

          {/* Simulated HTML5 Video if available */}
          {product.videoUrl && (
            <div className="p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block"></span>
                <span className="text-xs font-bold text-slate-300">Play Demo Video</span>
              </div>
              <a 
                id="play-demo-video-btn"
                href={product.videoUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="text-xs font-bold text-blue-400 hover:underline flex items-center space-x-1"
              >
                <span>Nonton Video 🎥</span>
              </a>
            </div>
          )}

          {/* PT Fas Tech Trust Badge */}
          <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/50 flex gap-3">
            <ShieldCheck className="w-8 h-8 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-blue-950">FasStore Buyer Protection</h4>
              <p className="text-xs text-slate-600 mt-1">Jaminan dana kembali 100% jika barang tidak sesuai deskripsi. Transaksi diproses aman oleh PT Fas Technology Solutions.</p>
            </div>
          </div>
        </div>

        {/* Right column: Details and Checkout Panel */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Header Metadata */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded-md">
                {product.category}
              </span>
              {product.isUmkm && (
                <span className="text-xs font-black text-emerald-700 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded-md">
                  UMKM Binaan
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center space-x-4">
              <div className="flex items-center text-amber-500">
                <Star className="w-4 h-4 fill-current shrink-0" />
                <span className="text-sm font-bold text-slate-700 ml-1">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-sm text-slate-600 font-semibold">Terjual {product.salesCount}+ pcs</span>
            </div>
          </div>

          {/* Price details */}
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100/50 space-y-2">
            {product.discountPercent > 0 && (
              <div className="flex items-center space-x-2">
                <span className="px-2 py-0.5 text-xs font-black bg-rose-100 text-rose-600 rounded-md">
                  {product.discountPercent}% OFF
                </span>
                <span className="text-sm text-slate-400 line-through">
                  Rp{product.originalPrice.toLocaleString("id-ID")}
                </span>
              </div>
            )}
            <div className="text-3xl font-black text-slate-900">
              Rp{product.discountedPrice.toLocaleString("id-ID")}
            </div>
          </div>

          {/* Variations Selectors */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-800">Pilih Variasi Produk:</h3>
            <div className="flex flex-wrap gap-2.5">
              {product.variations.map((v) => (
                <button
                  id={`variant-btn-${v.replace(/\s+/g, '-').toLowerCase()}`}
                  key={v}
                  onClick={() => setSelectedVariation(v)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                    selectedVariation === v 
                      ? "bg-blue-50 border-blue-600 text-blue-700" 
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Controls and Stock limits */}
          <div className="flex items-center space-x-6">
            <div className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-800">Jumlah Pembelian:</h3>
              <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl w-32 border border-slate-200">
                <button
                  id="qty-decrement-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 font-black flex items-center justify-center hover:bg-white rounded-lg transition"
                >
                  -
                </button>
                <span className="flex-1 text-center text-sm font-bold text-slate-800">
                  {quantity}
                </span>
                <button
                  id="qty-increment-btn"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="w-8 h-8 font-black flex items-center justify-center hover:bg-white rounded-lg transition"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="pt-6">
              <span className="text-xs text-slate-500 font-bold block">Stok Tersedia:</span>
              <span className="text-sm font-bold text-slate-800 block">{product.stock} pcs</span>
            </div>
          </div>

          {/* Delivery Estimator / Kurir Integrasi */}
          <div className="p-4 border border-slate-100 rounded-2xl bg-white space-y-3">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-blue-600" />
              <span>Sistem Pengiriman Integrasi (Biteship/RajaOngkir)</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Pilih Kurir:</label>
                <select
                  id="shipping-carrier-select"
                  value={selectedCarrier}
                  onChange={(e) => setSelectedCarrier(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-200 rounded-xl p-2.5 focus:ring-blue-500"
                >
                  <option>J&T Express</option>
                  <option>JNE REG</option>
                  <option>SiCepat Gokil</option>
                  <option>Biteship Sameday</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-slate-400">Ongkos Kirim Estimasi:</label>
                <div className="text-sm font-black text-slate-800 py-2">
                  {shippingCost === 0 ? "Gratis Ongkir" : `Rp${shippingCost.toLocaleString("id-ID")}`}
                </div>
              </div>
            </div>
          </div>

          {/* Action Callouts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              id="detail-chat-btn"
              onClick={() => onOpenChat(product)}
              className="p-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <span>Chat Penjual</span>
            </button>

            <motion.button
              id="detail-wishlist-btn"
              onClick={handleWishlistClick}
              whileTap={{ scale: 0.95 }}
              className={`p-3 border font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition overflow-hidden relative cursor-pointer ${
                isWishlisted
                  ? "bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100"
                  : "bg-white hover:bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              {/* Ripples */}
              {wishlistRipples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ width: 0, height: 0, opacity: 0.6 }}
                  animate={{ width: 120, height: 120, opacity: 0 }}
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
                className="flex items-center gap-1.5"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current text-rose-500" : ""}`} />
                <span>{isWishlisted ? "Favorit" : "Simpan"}</span>
              </motion.div>
            </motion.button>

            <motion.button
              id="detail-add-to-cart-btn"
              onClick={handleAddToCartClick}
              disabled={product.stock <= 0}
              whileTap={{ scale: 0.95 }}
              className={`p-3 border font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 transition overflow-hidden relative cursor-pointer ${
                product.stock <= 0
                  ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                  : cartSuccess
                  ? "bg-emerald-500 border-emerald-500 text-white"
                  : "bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-600"
              }`}
            >
              {/* Ripples */}
              {cartRipples.map((ripple) => (
                <motion.span
                  key={ripple.id}
                  initial={{ width: 0, height: 0, opacity: 0.6 }}
                  animate={{ width: 150, height: 150, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute bg-blue-400/30 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                  }}
                />
              ))}

              <motion.div
                key={cartSuccess ? "added" : "not-added"}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-1.5"
              >
                {cartSuccess ? <Check className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                <span>{cartSuccess ? "Ditambahkan!" : "Masukkan Keranjang"}</span>
              </motion.div>
            </motion.button>

            <motion.button
              id="detail-buy-now-btn"
              onClick={() => {
                onAddToCart(product, selectedVariation, quantity);
                // navigate immediately to cart
                onBack();
              }}
              disabled={product.stock <= 0}
              whileTap={{ scale: 0.95 }}
              className={`col-span-2 sm:col-span-1 p-3 font-bold text-xs rounded-xl flex items-center justify-center transition cursor-pointer ${
                product.stock <= 0
                  ? "bg-slate-400 text-white cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-900/10"
              }`}
            >
              <span>Beli Sekarang</span>
            </motion.button>
          </div>

          {/* Product Description and AI Translation Option */}
          <div className="border-t border-slate-100 pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">Deskripsi Produk</h3>
              
              <button
                id="ai-translate-desc-btn"
                onClick={handleTranslate}
                className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-100 text-[10px] font-black text-blue-600 transition"
              >
                {translating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Globe className="w-3.5 h-3.5" />
                )}
                <span>Terjemahkan ke {currentLang === "id" ? "English" : "Indonesia"} (AI)</span>
              </button>
            </div>

            <div className="text-slate-700 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
              {descriptionHtml}
            </div>
          </div>

          {/* Specifications Table */}
          <div className="border-t border-slate-100 pt-6 space-y-3">
            <h3 className="text-base font-black text-slate-900">Spesifikasi Detail</h3>
            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50">
              <table className="w-full text-xs text-slate-700 border-collapse">
                <tbody>
                  {Object.entries(product.specifications).map(([key, val], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? "bg-white" : "bg-transparent"}>
                      <td className="p-3 font-black text-slate-400 w-1/3 border-b border-slate-100/50">{key}</td>
                      <td className="p-3 font-semibold text-slate-800 border-b border-slate-100/50">{val}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="p-3 font-black text-slate-400 border-b border-slate-100/50">Berat Pengiriman</td>
                    <td className="p-3 font-semibold text-slate-800 border-b border-slate-100/50">{product.weight} gram</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Reviews list */}
          <div className="border-t border-slate-100 pt-6 space-y-4">
            <h3 className="text-base font-black text-slate-900">Review Pembeli ({reviews.length})</h3>
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <img 
                        src={rev.buyerAvatar} 
                        alt={rev.buyerName} 
                        className="w-8 h-8 rounded-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-bold text-xs text-slate-950">{rev.buyerName}</h4>
                        <span className="text-[10px] text-slate-400 font-bold">{rev.date} • Variasi: {rev.productVariation}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-amber-500">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Q&A Section */}
          <div className="border-t border-slate-100 pt-6 space-y-4">
            <h3 className="text-base font-black text-slate-900">Diskusi / Tanya Jawab</h3>
            
            <form onSubmit={handleAddQuestion} className="flex gap-2.5">
              <input
                id="new-question-input"
                type="text"
                placeholder="Tanyakan detail produk kepada penjual..."
                value={newQuestionText}
                onChange={(e) => setNewQuestionText(e.target.value)}
                className="flex-1 text-xs border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-hidden focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                id="submit-question-btn"
                type="submit"
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition cursor-pointer flex items-center space-x-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim</span>
              </button>
            </form>

            <div className="space-y-4">
              {questions.map((q) => (
                <div key={q.id} className="p-4 bg-white border border-slate-100 rounded-2xl text-xs space-y-3">
                  <div className="text-left space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-slate-900">{q.buyerName}</span>
                      <span className="text-[10px] text-slate-400 font-bold">{q.date}</span>
                    </div>
                    <p className="text-slate-600 font-medium bg-slate-50 p-2 rounded-lg">Q: {q.question}</p>
                  </div>

                  {q.answer ? (
                    <div className="pl-4 border-l-2 border-blue-500 text-left space-y-1 bg-blue-50/30 p-2 rounded-r-lg">
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-blue-900 flex items-center gap-1">
                          <Bot className="w-3 h-3 text-blue-600" />
                          <span>{product.storeName} (Seller)</span>
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold">{q.answerDate}</span>
                      </div>
                      <p className="text-slate-700 italic">A: {q.answer}</p>
                    </div>
                  ) : (
                    <div className="pl-4 text-slate-400 italic text-[10px]">Menunggu jawaban dari penjual...</div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

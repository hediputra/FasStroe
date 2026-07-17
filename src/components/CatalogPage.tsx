import React, { useState, useEffect } from "react";
import { 
  Search, SlidersHorizontal, Star, ShoppingBag, ArrowUpDown, 
  Scale, X, Check, Truck, Percent, Info, ShoppingCart, ThumbsUp, AlertCircle
} from "lucide-react";
import { Product } from "../types";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "motion/react";

interface CatalogPageProps {
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onAddToCart: (p: Product, variation: string, qty: number) => void;
  onAddToWishlist: (p: Product) => void;
  wishlistedIds: string[];
  initialSearchQuery: string;
  initialCategory: string;
}

export default function CatalogPage({
  products,
  onSelectProduct,
  onAddToCart,
  onAddToWishlist,
  wishlistedIds,
  initialSearchQuery,
  initialCategory,
}: CatalogPageProps) {
  // Compare products state
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [compareError, setCompareError] = useState<string | null>(null);

  // Filters state
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "Semua");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("relevance");

  useEffect(() => {
    setSearchQuery(initialSearchQuery);
  }, [initialSearchQuery]);

  useEffect(() => {
    setSelectedCategory(initialCategory || "Semua");
  }, [initialCategory]);

  const handleToggleCompare = (product: Product) => {
    setCompareProducts((prev) => {
      const isAlreadyAdded = prev.some((p) => p.id === product.id);
      if (isAlreadyAdded) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 2) {
        setCompareError("Anda hanya dapat membandingkan maksimal 2 produk secara bersamaan.");
        setTimeout(() => setCompareError(null), 4000);
        return prev;
      }
      return [...prev, product];
    });
  };

  const categories = ["Semua", "Makanan", "Minuman", "Fashion", "Elektronik", "Kerajinan", "Kesehatan", "Rumah Tangga"];

  // Perform filtration
  const filteredProducts = products.filter((p) => {
    // 1. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = p.name.toLowerCase().includes(q);
      const descMatch = p.description.toLowerCase().includes(q);
      const storeMatch = p.storeName.toLowerCase().includes(q);
      const keywordMatch = p.keywords && p.keywords.some(k => k.toLowerCase().includes(q));
      if (!nameMatch && !descMatch && !storeMatch && !keywordMatch) return false;
    }

    // 2. Category
    if (selectedCategory !== "Semua" && p.category !== selectedCategory) {
      return false;
    }

    // 3. Min Price
    if (minPrice && p.discountedPrice < parseFloat(minPrice)) {
      return false;
    }

    // 4. Max Price
    if (maxPrice && p.discountedPrice > parseFloat(maxPrice)) {
      return false;
    }

    // 5. Min Rating
    if (p.rating < minRating) {
      return false;
    }

    return true;
  });

  // Perform Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") {
      return a.discountedPrice - b.discountedPrice;
    }
    if (sortBy === "price-high") {
      return b.discountedPrice - a.discountedPrice;
    }
    if (sortBy === "rating") {
      return b.rating - a.rating;
    }
    if (sortBy === "sales") {
      return b.salesCount - a.salesCount;
    }
    return 0; // relevance
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fadeIn">
      
      {/* Title Header */}
      <div className="max-w-2xl mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">Jelajahi Produk Lokal Unggulan</h1>
        <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1.5">Setiap produk bersertifikasi, diproduksi langsung oleh tangan terampil UMKM Indonesia binaan PT Fas Technology Solutions.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Side: Filter Sidebar */}
        <aside className="w-full lg:w-64 bg-white border border-slate-100 rounded-3xl p-5 space-y-6 shrink-0 sticky top-28 shadow-3xs">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4 text-blue-600" />
              <span>Filter Cari</span>
            </h3>
            <button
              id="clear-filters-btn"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
                setMinPrice("");
                setMaxPrice("");
                setMinRating(0);
                setSortBy("relevance");
              }}
              className="text-[10px] font-black text-blue-600 hover:underline cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Search box within sidebar */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-slate-400">Pencarian Kata Kunci:</label>
            <div className="relative">
              <input
                id="catalog-search-box"
                type="text"
                placeholder="Cari kopi, kerajinan..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-3 py-2 pr-8 text-xs font-semibold border border-slate-200 rounded-xl bg-slate-50/50"
              />
              <Search className="absolute right-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>

          {/* Category Facets */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-slate-400">Kategori Katalog:</label>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  id={`filter-cat-${cat.toLowerCase()}`}
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition flex items-center justify-between ${
                    selectedCategory === cat
                      ? "bg-blue-50 text-blue-600 font-extrabold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>}
                </button>
              ))}
            </div>
          </div>

          {/* Price Boundaries */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-slate-400">Batas Harga (Rupiah):</label>
            <div className="grid grid-cols-2 gap-2">
              <input
                id="catalog-min-price"
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full text-xs font-semibold border border-slate-200 p-2 rounded-xl bg-slate-50/50"
              />
              <input
                id="catalog-max-price"
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full text-xs font-semibold border border-slate-200 p-2 rounded-xl bg-slate-50/50"
              />
            </div>
          </div>

          {/* Star Ratings Filter */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase text-slate-400">Rating Minimal Pembeli:</label>
            <div className="space-y-1">
              {[4, 4.5, 4.8].map((stars) => (
                <button
                  id={`filter-stars-${stars}`}
                  key={stars}
                  onClick={() => setMinRating(stars)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                    minRating === stars
                      ? "bg-blue-50 text-blue-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                    <span>{stars}+ Keatas</span>
                  </div>
                  {minRating === stars && <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* Right Side: Catalog Grid */}
        <div className="flex-1 space-y-6">
          
          {/* Top Sort Options Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-3xs">
            <span className="text-xs text-slate-500 font-bold">
              Menampilkan <span className="text-slate-900 font-extrabold">{sortedProducts.length}</span> Produk Terkait
            </span>

            <div className="flex items-center space-x-2.5">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Urutkan:</span>
              <select
                id="catalog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs font-bold border border-slate-200 rounded-xl px-3 py-1.5 bg-white focus:ring-blue-500"
              >
                <option value="relevance">Paling Sesuai</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="sales">Paling Laris</option>
              </select>
            </div>
          </div>

          {/* Results Grid */}
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl space-y-3.5 p-8">
              <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto" />
              <h3 className="font-extrabold text-slate-900 text-lg">Produk Tidak Ditemukan</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">Kami tidak dapat menemukan produk yang sesuai dengan filter Anda. Coba reset filter atau gunakan kata kunci lain.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onViewDetails={onSelectProduct}
                  onAddToCart={(p, v) => {
                    onAddToCart(p, v, 1);
                  }}
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlistedIds.includes(prod.id)}
                  onToggleCompare={handleToggleCompare}
                  isComparing={compareProducts.some(p => p.id === prod.id)}
                />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Floating Comparison Bar */}
      <AnimatePresence>
        {compareProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 100, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 100, x: "-50%" }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white rounded-3xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl border border-slate-800 w-[92%] sm:w-auto min-w-[320px] sm:min-w-[550px] max-w-[700px]"
            id="floating-compare-bar"
          >
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="p-2 bg-blue-600/25 rounded-xl border border-blue-500/35 text-blue-400">
                <Scale className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-300">Bandingkan Produk</h4>
                <p className="text-[10px] text-slate-400 font-medium">
                  {compareProducts.length === 1 
                    ? "Pilih 1 produk lagi untuk membandingkan" 
                    : "2 Produk terpilih siap dibandingkan!"}
                </p>
              </div>
            </div>

            {/* Selected items list */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {compareProducts.map((p) => (
                  <div key={p.id} className="relative group/thumb">
                    <img
                      src={p.imageUrl}
                      alt=""
                      className="w-10 h-10 rounded-lg object-cover bg-slate-800 border-2 border-slate-900 shadow-md shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      onClick={() => handleToggleCompare(p)}
                      className="absolute -top-1 -right-1 bg-rose-600 text-white rounded-full p-0.5 hover:bg-rose-700 transition"
                      title="Hapus"
                      id={`remove-thumb-btn-${p.id}`}
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
                {compareProducts.length < 2 && (
                  <div className="w-10 h-10 rounded-lg border-2 border-dashed border-slate-700 flex items-center justify-center bg-slate-800/50 text-slate-500 text-xs font-black">
                    +
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCompareProducts([])}
                  className="px-3 py-2 text-[10px] font-black uppercase text-slate-400 hover:text-white transition cursor-pointer"
                  id="btn-clear-compare"
                >
                  Reset
                </button>
                <button
                  disabled={compareProducts.length < 2}
                  onClick={() => setShowCompareModal(true)}
                  className={`px-4 py-2 text-xs font-black rounded-xl uppercase transition flex items-center gap-1.5 cursor-pointer ${
                    compareProducts.length === 2
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25"
                      : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  }`}
                  id="btn-trigger-compare-now"
                >
                  <span>Bandingkan</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Errors Notification Toast */}
      <AnimatePresence>
        {compareError && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-800 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-bold"
            id="compare-error-toast"
          >
            <AlertCircle className="w-4 h-4 text-rose-500" />
            <span>{compareError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compare Modal side-by-side Specs */}
      <AnimatePresence>
        {showCompareModal && compareProducts.length === 2 && (() => {
          const prodA = compareProducts[0];
          const prodB = compareProducts[1];

          // Compute specs keys
          const allSpecKeys: string[] = [];
          [prodA, prodB].forEach((p) => {
            if (p.specifications) {
              Object.keys(p.specifications).forEach((k) => {
                if (!allSpecKeys.includes(k)) {
                  allSpecKeys.push(k);
                }
              });
            }
          });

          // Compute cheaper info
          const isACheaper = prodA.discountedPrice < prodB.discountedPrice;
          const isBCheaper = prodB.discountedPrice < prodA.discountedPrice;
          const priceDiff = Math.abs(prodA.discountedPrice - prodB.discountedPrice);
          const percentDiff = Math.round((priceDiff / Math.max(prodA.discountedPrice, prodB.discountedPrice)) * 100);

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-slate-100 flex flex-col"
                id="product-compare-modal"
              >
                {/* Modal Header */}
                <div className="p-5 border-b border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-extrabold text-slate-950 text-sm sm:text-base">Perbandingan Spesifikasi Produk</h3>
                      <p className="text-[10px] sm:text-xs text-slate-500 font-semibold">Tinjau kesesuaian harga dan spesifikasi teknis kedua produk unggulan lokal.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCompareModal(false)}
                    className="p-2 text-slate-400 hover:text-slate-800 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition"
                    id="close-compare-modal-btn"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Modal Body / Scroll Container */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
                  
                  {/* Visual Header Row */}
                  <div className="grid grid-cols-2 gap-4 sm:gap-6">
                    {/* Product A */}
                    <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 text-center flex flex-col justify-between h-full relative overflow-hidden">
                      {isACheaper && (
                        <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-wider py-0.5 px-1.5 rounded-md flex items-center gap-0.5 shadow-sm">
                          <Check className="w-2.5 h-2.5" />
                          <span>Lebih Hemat {percentDiff}%</span>
                        </div>
                      )}
                      <div>
                        <img
                          src={prodA.imageUrl}
                          alt=""
                          className="w-28 h-28 mx-auto rounded-2xl object-cover bg-white shadow-3xs border border-slate-100 mb-3"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block mb-1">{prodA.category}</span>
                        <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm line-clamp-2 h-10 mb-2">{prodA.name}</h4>
                        <p className="text-[10px] text-slate-500 font-bold mb-3 flex items-center justify-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          <span>Toko: {prodA.storeName}</span>
                        </p>
                      </div>
                      <div className="space-y-2 mt-auto pt-3 border-t border-slate-100/60">
                        <div>
                          {prodA.discountPercent > 0 && (
                            <span className="text-[10px] text-slate-400 line-through block">
                              Rp{prodA.originalPrice.toLocaleString("id-ID")}
                            </span>
                          )}
                          <span className={`text-sm sm:text-base font-black ${isACheaper ? "text-emerald-600" : "text-slate-900"}`}>
                            Rp{prodA.discountedPrice.toLocaleString("id-ID")}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            onAddToCart(prodA, prodA.variations[0] || "Standard", 1);
                            setShowCompareModal(false);
                          }}
                          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-[10px] rounded-xl flex items-center justify-center gap-1.5 uppercase cursor-pointer"
                          id={`compare-add-cart-A-${prodA.id}`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Beli Sekarang</span>
                        </button>
                      </div>
                    </div>

                    {/* Product B */}
                    <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 text-center flex flex-col justify-between h-full relative overflow-hidden">
                      {isBCheaper && (
                        <div className="absolute top-2 left-2 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-wider py-0.5 px-1.5 rounded-md flex items-center gap-0.5 shadow-sm">
                          <Check className="w-2.5 h-2.5" />
                          <span>Lebih Hemat {percentDiff}%</span>
                        </div>
                      )}
                      <div>
                        <img
                          src={prodB.imageUrl}
                          alt=""
                          className="w-28 h-28 mx-auto rounded-2xl object-cover bg-white shadow-3xs border border-slate-100 mb-3"
                          referrerPolicy="no-referrer"
                        />
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block mb-1">{prodB.category}</span>
                        <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm line-clamp-2 h-10 mb-2">{prodB.name}</h4>
                        <p className="text-[10px] text-slate-500 font-bold mb-3 flex items-center justify-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                          <span>Toko: {prodB.storeName}</span>
                        </p>
                      </div>
                      <div className="space-y-2 mt-auto pt-3 border-t border-slate-100/60">
                        <div>
                          {prodB.discountPercent > 0 && (
                            <span className="text-[10px] text-slate-400 line-through block">
                              Rp{prodB.originalPrice.toLocaleString("id-ID")}
                            </span>
                          )}
                          <span className={`text-sm sm:text-base font-black ${isBCheaper ? "text-emerald-600" : "text-slate-900"}`}>
                            Rp{prodB.discountedPrice.toLocaleString("id-ID")}
                          </span>
                        </div>
                        <button
                          onClick={() => {
                            onAddToCart(prodB, prodB.variations[0] || "Standard", 1);
                            setShowCompareModal(false);
                          }}
                          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-[10px] rounded-xl flex items-center justify-center gap-1.5 uppercase cursor-pointer"
                          id={`compare-add-cart-B-${prodB.id}`}
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          <span>Beli Sekarang</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Comparisons Matrix Table */}
                  <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white">
                    <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-100 p-3 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                      <div className="text-left">Kriteria</div>
                      <div className="text-center">{prodA.storeName} (A)</div>
                      <div className="text-center">{prodB.storeName} (B)</div>
                    </div>

                    <div className="divide-y divide-slate-50 text-xs font-semibold text-slate-700 text-center">
                      
                      {/* Price diff descriptor */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Perbandingan Harga</div>
                        <div className={isACheaper ? "text-emerald-600 font-black" : "text-slate-500"}>
                          Rp{prodA.discountedPrice.toLocaleString("id-ID")} {isACheaper && "✓"}
                        </div>
                        <div className={isBCheaper ? "text-emerald-600 font-black" : "text-slate-500"}>
                          Rp{prodB.discountedPrice.toLocaleString("id-ID")} {isBCheaper && "✓"}
                        </div>
                      </div>

                      {/* Ratings and reviews */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Rating Pembeli</div>
                        <div className="flex items-center justify-center gap-1 font-bold text-slate-900">
                          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                          <span>{prodA.rating.toFixed(1)}</span>
                        </div>
                        <div className="flex items-center justify-center gap-1 font-bold text-slate-900">
                          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                          <span>{prodB.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      {/* Total Sales count */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Penjualan (Laris)</div>
                        <div className="text-slate-900 font-bold">{prodA.salesCount}+ Terjual</div>
                        <div className="text-slate-900 font-bold">{prodB.salesCount}+ Terjual</div>
                      </div>

                      {/* Stock availability */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Sisa Stok Gudang</div>
                        <div className={prodA.stock > 5 ? "text-emerald-600 font-bold" : "text-rose-500 font-bold"}>
                          {prodA.stock} unit
                        </div>
                        <div className={prodB.stock > 5 ? "text-emerald-600 font-bold" : "text-rose-500 font-bold"}>
                          {prodB.stock} unit
                        </div>
                      </div>

                      {/* Weight specifications */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Berat Pengiriman</div>
                        <div className="text-slate-800">{prodA.weight >= 1000 ? `${(prodA.weight/1000).toFixed(1)} kg` : `${prodA.weight} gram`}</div>
                        <div className="text-slate-800">{prodB.weight >= 1000 ? `${(prodB.weight/1000).toFixed(1)} kg` : `${prodB.weight} gram`}</div>
                      </div>

                      {/* Free shipping option */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Gratis Ongkir</div>
                        <div className="flex justify-center">
                          {prodA.isFreeShipping ? (
                            <span className="p-1 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100 flex items-center gap-1 text-[9px] uppercase font-black">
                              <Truck className="w-3.5 h-3.5" /> Ya
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px] font-bold">Tidak</span>
                          )}
                        </div>
                        <div className="flex justify-center">
                          {prodB.isFreeShipping ? (
                            <span className="p-1 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100 flex items-center gap-1 text-[9px] uppercase font-black">
                              <Truck className="w-3.5 h-3.5" /> Ya
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px] font-bold">Tidak</span>
                          )}
                        </div>
                      </div>

                      {/* Official store certification */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Sertifikasi Official</div>
                        <div className="text-slate-800 font-bold">
                          {prodA.isOfficial ? "Official Store ✓" : prodA.isUmkm ? "UMKM Binaan" : "Merchant Mitra"}
                        </div>
                        <div className="text-slate-800 font-bold">
                          {prodB.isOfficial ? "Official Store ✓" : prodB.isUmkm ? "UMKM Binaan" : "Merchant Mitra"}
                        </div>
                      </div>

                      {/* Specifications rows */}
                      {allSpecKeys.map((key) => {
                        const valA = prodA.specifications?.[key] || "-";
                        const valB = prodB.specifications?.[key] || "-";

                        return (
                          <div key={key} className="grid grid-cols-3 p-3 items-center">
                            <div className="text-left text-[10px] text-slate-400 font-black uppercase">{key}</div>
                            <div className="text-slate-800">{valA}</div>
                            <div className="text-slate-800">{valB}</div>
                          </div>
                        );
                      })}

                      {/* Product variations */}
                      <div className="grid grid-cols-3 p-3 items-center">
                        <div className="text-left text-[10px] text-slate-400 font-black uppercase">Pilihan Varian</div>
                        <div className="text-slate-600 font-mono text-[10px]">{prodA.variations?.join(", ") || "Standard"}</div>
                        <div className="text-slate-600 font-mono text-[10px]">{prodB.variations?.join(", ") || "Standard"}</div>
                      </div>
                    </div>
                  </div>

                  {/* Descriptions details box */}
                  <div className="space-y-2 text-left">
                    <h5 className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Detail Deskripsi Produk</h5>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 max-h-36 overflow-y-auto">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1">{prodA.name}</p>
                        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">{prodA.description}</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 max-h-36 overflow-y-auto">
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-1">{prodB.name}</p>
                        <p className="text-[11px] text-slate-600 leading-relaxed font-medium">{prodB.description}</p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Modal Footer actions */}
                <div className="p-5 border-t border-slate-100 bg-slate-50 flex justify-between items-center shrink-0">
                  <div className="flex items-center gap-2">
                    <Info className="w-4 h-4 text-blue-600" />
                    <p className="text-[10px] text-slate-500 font-bold">
                      Selisih harga: <strong className="text-slate-800 font-extrabold">Rp{priceDiff.toLocaleString("id-ID")}</strong> ({isACheaper ? `${prodA.storeName} lebih ekonomis` : `${prodB.storeName} lebih ekonomis`}).
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShowCompareModal(false);
                        setCompareProducts([]);
                      }}
                      className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
                      id="btn-dismiss-reset"
                    >
                      Reset Perbandingan
                    </button>
                    <button
                      onClick={() => setShowCompareModal(false)}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl transition cursor-pointer"
                      id="btn-dismiss-close"
                    >
                      Kembali ke Katalog
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

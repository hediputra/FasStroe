import React, { useState } from "react";
import { 
  Search, ShoppingCart, Heart, MessageSquare, Bell, User, 
  Store, Shield, HelpCircle, ArrowRightLeft, Coins, Award
} from "lucide-react";
import { User as UserType, UserRole } from "../types";

interface NavbarProps {
  currentUser: UserType;
  onSwitchRole: (role: UserRole) => void;
  cartCount: number;
  wishlistCount: number;
  onNavigateToView: (view: string) => void;
  onSearch: (query: string) => void;
  onSelectCategory: (category: string) => void;
  currentView: string;
}

export default function Navbar({
  currentUser,
  onSwitchRole,
  cartCount,
  wishlistCount,
  onNavigateToView,
  onSearch,
  onSelectCategory,
  currentView,
}: NavbarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    onNavigateToView("catalog");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-2xs">
      {/* Top Banner: Corporate details and currency balances */}
      <div className="bg-slate-950 text-white text-[10px] sm:text-xs font-semibold py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="bg-primary-light px-1.5 py-0.5 text-[9px] font-black rounded-sm uppercase tracking-wider">Misi Sosial</span>
            <span className="text-slate-300 font-bold">Mendukung UMKM Go Digital • PT Fas Technology Solutions</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-slate-300 font-bold">Koin: {currentUser.coins}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Award className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="text-slate-300 font-bold">Points: {currentUser.points}</span>
            </div>
            <div className="text-slate-300 font-bold">
              Saldo: <span className="text-primary-light font-extrabold">Rp{currentUser.balance.toLocaleString("id-ID")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <button 
            id="nav-logo-btn"
            onClick={() => {
              onSearch("");
              onSelectCategory("");
              onNavigateToView("home");
            }}
            className="flex items-center space-x-2.5 cursor-pointer group text-left shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center font-black text-white text-lg shadow-lg shadow-primary/25 group-hover:bg-primary-hover transition-all duration-300 group-hover:scale-105">
              F
            </div>
            <div>
              <span className="font-black text-xl tracking-tight text-primary block">FasStore</span>
              <span className="text-[9px] font-bold text-slate-400 block -mt-1.5 uppercase tracking-widest">PT Fas Tech</span>
            </div>
          </button>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-lg hidden md:block">
            <div className="relative flex items-center">
              <input
                id="nav-search-input"
                type="text"
                placeholder="Cari kopi lokal, kerajinan etnik, busana batik..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pr-10 text-xs font-semibold bg-slate-100 border-none focus:outline-hidden focus:ring-2 focus:ring-primary focus:bg-white rounded-full transition-all duration-300"
              />
              <button
                id="nav-search-btn"
                type="submit"
                className="absolute right-3.5 text-slate-400 hover:text-primary cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Utility Quick Links and Badges */}
          <div className="flex items-center space-x-3.5">
            
            {/* Wishlist Icon */}
            <button
              id="nav-wishlist-btn"
              onClick={() => onNavigateToView("wishlist")}
              className="p-2 text-slate-600 hover:text-rose-500 hover:bg-slate-100 rounded-full transition relative cursor-pointer"
              title="Favorit Saya"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button
              id="nav-cart-btn"
              onClick={() => onNavigateToView("cart")}
              className="p-2 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-full transition relative cursor-pointer"
              title="Keranjang Belanja"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-primary text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Chat Icon */}
            <button
              id="nav-chat-btn"
              onClick={() => onNavigateToView("chat")}
              className="p-2 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-full transition cursor-pointer"
              title="Chat Penjual"
            >
              <MessageSquare className="w-4.5 h-4.5" />
            </button>

            {/* Persona Switcher Box (Extremely powerful user feature) */}
            <div className="flex items-center space-x-1 p-1 bg-slate-100 border border-slate-200/40 rounded-full">
              <span className="text-[9px] font-extrabold uppercase text-slate-400 px-2 hidden lg:inline">Akses:</span>
              <button
                id="role-switch-buyer"
                onClick={() => {
                  onSwitchRole(UserRole.BUYER);
                  onNavigateToView("home");
                }}
                className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase transition-all duration-300 ${
                  currentUser.role === UserRole.BUYER 
                    ? "bg-white text-primary shadow-xs font-black" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Login sebagai Buyer"
              >
                Buyer
              </button>
              <button
                id="role-switch-seller"
                onClick={() => {
                  onSwitchRole(UserRole.SELLER);
                  onNavigateToView("seller-dashboard");
                }}
                className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase transition-all duration-300 ${
                  currentUser.role === UserRole.SELLER 
                    ? "bg-primary text-white shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Akses Seller Center"
              >
                Seller
              </button>
              <button
                id="role-switch-admin"
                onClick={() => {
                  onSwitchRole(UserRole.ADMIN);
                  onNavigateToView("admin-dashboard");
                }}
                className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase transition-all duration-300 ${
                  currentUser.role === UserRole.ADMIN 
                    ? "bg-slate-900 text-white shadow-xs" 
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Akses Admin Console"
              >
                Admin
              </button>
            </div>

            {/* User Profile Avatar */}
            <div className="flex items-center space-x-2 shrink-0 pl-1">
              <img 
                src={currentUser.avatarUrl} 
                alt={currentUser.name} 
                className="w-8 h-8 rounded-full object-cover border-2 border-slate-100"
                referrerPolicy="no-referrer"
              />
              <div className="text-left hidden xl:block">
                <p className="text-xs font-bold text-slate-900 leading-tight truncate w-24">{currentUser.name}</p>
                <p className="text-[9px] text-slate-400 font-extrabold capitalize leading-tight">{currentUser.role} Account</p>
              </div>
            </div>

          </div>

        </div>

        {/* Secondary Links row: categories, promo, help, blog */}
        <div className="flex flex-wrap items-center gap-6 text-[11px] font-black uppercase tracking-wider text-slate-500 pt-3 border-t border-slate-100 mt-2 font-display">
          <button id="sublink-home" onClick={() => onNavigateToView("home")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "home" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Beranda</button>
          <button id="sublink-catalog" onClick={() => onNavigateToView("catalog")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "catalog" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Produk Lokal</button>
          <button id="sublink-services" onClick={() => onNavigateToView("service-marketplace")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "service-marketplace" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Jasa Digital PT Fas</button>
          <button id="sublink-loyalty" onClick={() => onNavigateToView("loyalty-affiliate")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "loyalty-affiliate" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Loyalty & Afiliasi</button>
          <button id="sublink-vouchers" onClick={() => onNavigateToView("vouchers")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "vouchers" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Promo & Voucher</button>
          <button id="sublink-blog" onClick={() => onNavigateToView("blog")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "blog" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Blog Inspirasi</button>
          <button id="sublink-about" onClick={() => onNavigateToView("about")} className={`hover:text-primary transition-colors py-1 cursor-pointer ${currentView === "about" ? "text-primary font-extrabold border-b-2 border-primary" : ""}`}>Tentang Kami</button>
          <button id="sublink-faq" onClick={() => onNavigateToView("faq")} className="hover:text-primary transition-colors py-1 cursor-pointer">Pusat Bantuan</button>
        </div>
      </div>
    </header>
  );
}

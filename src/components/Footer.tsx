import React from "react";
import { Mail, Phone, MapPin, ShieldCheck, Heart } from "lucide-react";

interface FooterProps {
  onNavigateToView: (view: string) => void;
  onSelectCategory: (category: string) => void;
}

export default function Footer({ onNavigateToView, onSelectCategory }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      
      {/* Primary Footer Links Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-left">
          
          {/* Logo Brand / Corporate Info */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-black text-white text-base">
                F
              </div>
              <div>
                <span className="font-black text-base text-white tracking-tight block">FasStore</span>
                <span className="text-[9px] font-black tracking-widest text-primary-light block -mt-1 uppercase">PT Fas Tech</span>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              FasStore adalah platform marketplace khusus produk UMKM Indonesia yang dikelola profesional oleh **PT Fas Technology Solutions**. Kami mendigitalisasikan, mengamankan, dan memberdayakan pelaku usaha kecil nasional.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>Gedung Fas Tower Lt. 12, Sudirman, Jakarta Selatan</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                <span>support@fastech.id</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                <span>+62 (21) 500-1289</span>
              </div>
            </div>
          </div>

          {/* Column 2: Kategori */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">Kategori Pilihan</h4>
            <ul className="space-y-1.5 text-xs">
              {["Makanan", "Fashion", "Kerajinan", "Kesehatan", "Rumah Tangga"].map((cat) => (
                <li key={cat}>
                  <button
                    id={`footer-cat-link-${cat.toLowerCase()}`}
                    onClick={() => {
                      onSelectCategory(cat);
                      onNavigateToView("catalog");
                    }}
                    className="hover:text-primary-light transition cursor-pointer"
                  >
                    Produk {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Layanan Kami */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">Layanan PT Fas</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => onNavigateToView("about")} className="hover:text-primary-light transition cursor-pointer">Tentang FasStore</button></li>
              <li><button onClick={() => onNavigateToView("blog")} className="hover:text-primary-light transition cursor-pointer">Blog Inspirasi</button></li>
              <li><button onClick={() => onNavigateToView("faq")} className="hover:text-primary-light transition cursor-pointer">Pusat Bantuan FAQ</button></li>
              <li><button onClick={() => onNavigateToView("about")} className="hover:text-primary-light transition cursor-pointer">Karir Bekerja</button></li>
              <li><button onClick={() => onNavigateToView("about")} className="hover:text-primary-light transition cursor-pointer">Mitra Afiliasi</button></li>
            </ul>
          </div>

          {/* Column 4: Legal & Policy */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-sm text-white uppercase tracking-wider font-display">Keamanan & Kebijakan</h4>
            <ul className="space-y-1.5 text-xs">
              <li><button onClick={() => onNavigateToView("privacy")} className="hover:text-primary-light transition cursor-pointer">Kebijakan Privasi</button></li>
              <li><button onClick={() => onNavigateToView("terms")} className="hover:text-primary-light transition cursor-pointer">Syarat & Ketentuan</button></li>
              <li><button onClick={() => onNavigateToView("about")} className="hover:text-primary-light transition cursor-pointer">PT Fas Solutions</button></li>
            </ul>
            <div className="pt-2">
              <div className="inline-flex items-center space-x-1.5 px-2 py-1 rounded-md bg-primary-light/10 border border-primary-light/20 text-primary-light text-[10px] font-black uppercase">
                <ShieldCheck className="w-3.5 h-3.5 fill-current text-primary-light" />
                <span>ISO 27001 SECURE</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Area */}
      <div className="border-t border-slate-900 py-6 bg-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="font-medium text-slate-500">
            © {new Date().getFullYear()} PT Fas Technology Solutions. All rights reserved.
          </p>
          <p className="flex items-center space-x-1 font-bold text-slate-500">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
            <span>untuk memajukan UMKM Indonesia</span>
          </p>
        </div>
      </div>

    </footer>
  );
}

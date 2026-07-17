import React from "react";
import { Shield, Sparkles, Handshake, Users, Award, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left animate-fadeIn">
      
      {/* Hero Banner Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <span className="px-3 py-1 bg-blue-50 border border-blue-100 text-blue-700 font-black text-xs uppercase rounded-md tracking-wider inline-block">
            Profil Perusahaan
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight">
            PT Fas Technology Solutions
          </h1>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            PT Fas Technology Solutions adalah perusahaan teknologi terkemuka Indonesia yang berkomitmen penuh dalam membangun solusi digital inklusif. Kami percaya bahwa tulang punggung ekonomi nasional, yaitu para pelaku Usaha Mikro, Kecil, dan Menengah (UMKM), berhak mendapatkan teknologi terbaik untuk bersaing di era digital global.
          </p>
          <div className="pt-2">
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-2 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-black">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>Target 10,000+ UMKM Go Digital Tahun Ini!</span>
            </div>
          </div>
        </div>
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-md border border-slate-100">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80" 
            alt="Fas Technology Team" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Social Mission Infographic Section */}
      <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-8">
        <div className="max-w-2xl text-left">
          <h2 className="text-2xl font-black text-slate-900">Misi Sosial & Pemberdayaan</h2>
          <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-2">Setiap transaksi di FasStore berkontribusi langsung pada kelangsungan hidup pengrajin lokal dan pengusaha mikro di seluruh pelosok Indonesia.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { metric: "100%", title: "Tanpa Biaya Admin Sembunyi", desc: "Sistem transparan yang menguntungkan UMKM lokal.", icon: Shield },
            { metric: "34+", title: "Provinsi Terjangkau", desc: "Mendukung pasokan kerajinan dan kopi dari seluruh wilayah nusantara.", icon: Users },
            { metric: "Rp1.2B+", title: "Omset UMKM Disalurkan", desc: "Penyaluran dana langsung secara berkala ke dompet merchant.", icon: Award },
            { metric: "AI Assisted", title: "Optimasi Jualan AI", desc: "Setiap merchant mendapat bantuan menulis deskripsi gratis dari Gemini AI.", icon: Sparkles },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-5 text-left space-y-3 shadow-3xs">
                <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 w-10 h-10 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-2xl font-black text-blue-950 block">{item.metric}</span>
                  <span className="font-extrabold text-xs text-slate-900 block mt-1">{item.title}</span>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-1 leading-relaxed">{item.desc}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Values & Corporate Statements */}
      <div className="space-y-6">
        <h2 className="text-2xl font-black text-slate-950">Nilai-Nilai Inti Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Kepercayaan Legal & Aman",
              desc: "Seluruh transaksi dilindungi oleh PT Fas Technology Solutions bekerja sama dengan gerbang pembayaran resmi dan berlisensi Bank Indonesia.",
              icon: Shield
            },
            {
              title: "Modernitas & Inovasi",
              desc: "Memanfaatkan asisten kecerdasan buatan (Gemini AI) untuk membantu pengusaha lokal bersaing secara profesional.",
              icon: Sparkles
            },
            {
              title: "Kemitraan Jangka Panjang",
              desc: "Kami mendampingi para pelaku usaha tidak hanya dengan platform, tetapi juga lewat modul pelatihan berkala gratis.",
              icon: Handshake
            }
          ].map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="p-6 border border-slate-100 rounded-2xl space-y-3 bg-white text-left shadow-3xs">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 w-9 h-9 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-slate-950 text-sm">{val.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

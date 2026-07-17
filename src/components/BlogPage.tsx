import React, { useState } from "react";
import { BookOpen, User, Calendar, Clock, ArrowLeft, Tag, Share2, HelpCircle } from "lucide-react";
import { Article } from "../types";

interface BlogPageProps {
  articles: Article[];
}

export default function BlogPage({ articles }: BlogPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");

  const categoriesList = ["Semua", "Tips UMKM", "Digital Marketing", "Bisnis", "Inspirasi", "Teknologi"];

  const filteredArticles = activeCategory === "Semua"
    ? articles
    : articles.filter(a => a.category === activeCategory);

  const handleRead = (art: Article) => {
    setSelectedArticle(art);
    // Scroll to top of reading container
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Simulated JSON-LD Schema.org for Article SEO Compliance
  const getJsonLdSchema = (art: Article) => {
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": art.title,
      "description": art.summary,
      "image": art.imageUrl,
      "author": {
        "@type": "Organization",
        "name": art.author
      },
      "publisher": {
        "@type": "Organization",
        "name": "PT Fas Technology Solutions",
        "logo": {
          "@type": "ImageObject",
          "url": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150"
        }
      },
      "datePublished": "2026-07-17",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://fasstore.com/blog/${art.slug}`
      }
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left">
      
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2.5 mb-6 text-xs text-slate-400 font-bold">
        <span>FasStore</span>
        <span>/</span>
        <button onClick={() => setSelectedArticle(null)} className="hover:text-blue-600">Blog & Inspirasi</button>
        {selectedArticle && (
          <>
            <span>/</span>
            <span className="text-slate-700 truncate max-w-xs">{selectedArticle.title}</span>
          </>
        )}
      </div>

      {!selectedArticle ? (
        // LIST OF ARTICLES VIEW
        <div className="space-y-8 animate-fadeIn">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-black text-slate-900 leading-tight">Blog Inspirasi & Tips Bisnis UMKM</h1>
            <p className="text-sm text-slate-500 font-medium mt-2">Dapatkan kiat-kiat praktis, berita digitalisasi, dan panduan menaikkelaskan bisnis UMKM Anda bersama tim PT Fas Technology Solutions.</p>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100">
            {categoriesList.map((cat) => (
              <button
                id={`blog-tab-btn-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-black transition cursor-pointer border ${
                  activeCategory === cat
                    ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-900/10"
                    : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((art) => (
              <div 
                key={art.id} 
                className="bg-white border border-slate-100/80 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <img 
                    src={art.imageUrl} 
                    alt={art.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-slate-950/80 backdrop-blur-xs text-white text-[9px] font-black tracking-wider uppercase rounded-md border border-white/10">
                    {art.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h2 className="font-extrabold text-slate-950 text-base line-clamp-2 hover:text-blue-600 transition">
                      {art.title}
                    </h2>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 font-medium">
                      {art.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{art.readTime}</span>
                    </div>
                    <button 
                      id={`read-article-btn-${art.id}`}
                      onClick={() => handleRead(art)}
                      className="text-xs font-black text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      Baca Selengkapnya
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // INDIVIDUAL READ VIEW
        <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn pb-12">
          
          {/* SEO Metadata and Schema.org Logger helper for user validation */}
          <div className="p-4 rounded-xl border border-blue-50 bg-blue-50/20 text-xs text-blue-900 space-y-1.5 font-semibold">
            <p className="text-[10px] uppercase font-bold tracking-wider text-blue-600 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5" />
              <span>SEO & Schema.org Active (JSON-LD JSON)</span>
            </p>
            <p className="font-mono text-[10px] overflow-x-auto p-2 bg-slate-900 text-slate-300 rounded-lg">
              {JSON.stringify(getJsonLdSchema(selectedArticle), null, 2)}
            </p>
          </div>

          <button
            id="back-to-blog-btn"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Blog</span>
          </button>

          <div className="space-y-4">
            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-black text-[10px] tracking-wider uppercase rounded-md border border-blue-100 inline-block">
              {selectedArticle.category}
            </span>
            
            <h1 className="text-3xl sm:text-4xl font-black text-slate-950 leading-tight">
              {selectedArticle.title}
            </h1>

            {/* Author and metadata */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-bold border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-1.5">
                <User className="w-4 h-4 text-slate-300" />
                <span className="text-slate-600">{selectedArticle.author}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-slate-300" />
                <span>{selectedArticle.date}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-slate-300" />
                <span>{selectedArticle.readTime}</span>
              </div>
            </div>
          </div>

          {/* Banner image */}
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-100">
            <img 
              src={selectedArticle.imageUrl} 
              alt="" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Content Body */}
          <div 
            className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
          />

          {/* Sharing card */}
          <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl flex flex-wrap gap-4 items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">Bagikan artikel ini ke media sosial Anda untuk mendukung gerakan UMKM Go Digital!</span>
            <button
              id="share-article-btn"
              onClick={() => alert("Simulasi: Link artikel disalin ke clipboard!")}
              className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer inline-flex items-center space-x-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Bagikan Link</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

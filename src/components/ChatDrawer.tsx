import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, X, ShieldCheck, ShoppingBag, Bot, RefreshCw } from "lucide-react";
import { Product, ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeProduct?: Product | null;
  buyerName: string;
}

export default function ChatDrawer({ isOpen, onClose, activeProduct, buyerName }: ChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize conversations
  useEffect(() => {
    if (isOpen) {
      const welcomeMsg: ChatMessage = {
        id: "welcome",
        senderId: "merchant",
        senderName: activeProduct?.storeName || "FasStore Merchant",
        receiverId: "buyer",
        text: activeProduct 
          ? `Halo Kak ${buyerName}! Terima kasih telah tertarik dengan "${activeProduct.name}". Ada yang bisa kami bantu? Produk ini 100% original UMKM lokal premium lho! 😊`
          : `Halo Kak ${buyerName}! Ada yang bisa kami bantu mengenai layanan FasStore PT Fas Technology Solutions?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        productId: activeProduct?.id
      };
      setMessages([welcomeMsg]);
    }
  }, [isOpen, activeProduct, buyerName]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const buyerMsgText = inputText;
    setInputText("");

    const buyerMsg: ChatMessage = {
      id: `buyer-${Date.now()}`,
      senderId: "buyer",
      senderName: buyerName,
      receiverId: "merchant",
      text: buyerMsgText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      productId: activeProduct?.id
    };

    setMessages((prev) => [...prev, buyerMsg]);
    setIsTyping(true);

    try {
      const response = await fetch("/api/gemini/chat-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: buyerMsgText,
          storeName: activeProduct?.storeName || "FasStore Verified Merchant",
          productName: activeProduct?.name || "Produk Pilihan UMKM",
          price: activeProduct?.discountedPrice || activeProduct?.originalPrice || "Harga Spesial",
          buyerName: buyerName
        })
      });

      const data = await response.json();
      setIsTyping(false);

      const merchantMsg: ChatMessage = {
        id: `merchant-${Date.now()}`,
        senderId: "merchant",
        senderName: activeProduct?.storeName || "FasStore Merchant",
        receiverId: "buyer",
        text: data.reply || "Maaf Kak, saat ini jaringan kami sedang sibuk. Silakan tanyakan kembali sesaat lagi.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        productId: activeProduct?.id
      };

      setMessages((prev) => [...prev, merchantMsg]);
    } catch (error) {
      console.error("Failed to generate chat reply:", error);
      setIsTyping(false);
      
      const fallbackMsg: ChatMessage = {
        id: `merchant-${Date.now()}`,
        senderId: "merchant",
        senderName: activeProduct?.storeName || "FasStore Merchant",
        receiverId: "buyer",
        text: `Terima kasih atas pertanyaannya Kak! Tim admin kami sedang mengecek detail untuk ${activeProduct?.name || "produk ini"}. Kami akan segera menghubungi Kakak kembali. Silakan lakukan checkout karena stok sangat terbatas ya!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        productId: activeProduct?.id
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 transition-opacity"
            onClick={onClose}
          />

          {/* Sliding drawer */}
          <motion.div
            id="chat-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col border-l border-slate-100"
          >
            {/* Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white uppercase text-sm border-2 border-blue-400">
                    {activeProduct?.storeName.slice(0, 2) || "FS"}
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm flex items-center gap-1">
                    {activeProduct?.storeName || "FasStore Merchant"}
                    <ShieldCheck className="w-4 h-4 text-blue-400 fill-current" />
                  </h3>
                  <p className="text-xs text-slate-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                    Online • AI Assistant Active
                  </p>
                </div>
              </div>
              <button 
                id="close-chat-btn"
                onClick={onClose} 
                className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Product context banner */}
            {activeProduct && (
              <div className="p-3 bg-blue-50/70 border-b border-blue-100/50 flex items-center gap-3">
                <img 
                  src={activeProduct.imageUrl} 
                  alt={activeProduct.name} 
                  className="w-10 h-10 rounded-lg object-cover bg-white border border-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Menanyakan Produk</p>
                  <p className="text-xs text-slate-800 font-medium truncate">{activeProduct.name}</p>
                  <p className="text-xs text-slate-500 font-bold">
                    Rp{activeProduct.discountedPrice.toLocaleString("id-ID")}
                  </p>
                </div>
                <div className="text-xs font-semibold px-2 py-1 rounded bg-blue-100 text-blue-800">
                  UMKM
                </div>
              </div>
            )}

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map((msg) => {
                const isMe = msg.senderId === "buyer";
                return (
                  <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-xs text-sm ${
                      isMe 
                        ? "bg-blue-600 text-white rounded-br-none" 
                        : "bg-white text-slate-800 rounded-bl-none border border-slate-100"
                    }`}>
                      {!isMe && (
                        <div className="flex items-center gap-1 mb-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          <Bot className="w-3 h-3" />
                          <span>AI Merchant Assistant</span>
                        </div>
                      )}
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      <span className={`block text-[10px] text-right mt-1 ${isMe ? "text-blue-200" : "text-slate-400"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-500 rounded-2xl rounded-bl-none px-4 py-3 shadow-xs border border-slate-100 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 bg-white flex gap-2 items-center">
              <input
                id="chat-input-field"
                type="text"
                placeholder="Tulis pesan ke penjual..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-4 py-2 text-sm border border-slate-200 rounded-full focus:outline-hidden focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 bg-slate-50"
              />
              <button
                id="send-chat-btn"
                type="submit"
                className="p-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

            <div className="p-2 bg-slate-50 text-center border-t border-slate-100 text-[10px] text-slate-400">
              Layanan Live Chat AI dilindungi oleh enkripsi PT Fas Technology Solutions.
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

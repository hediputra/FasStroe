import React, { useState } from "react";
import { 
  CreditCard, Truck, MapPin, CheckCircle2, ArrowRight, ShieldCheck, 
  RefreshCw, ClipboardCheck, ArrowLeft, QrCode
} from "lucide-react";
import { CartItem, Voucher, Order, OrderStatus, User } from "../types";

interface CheckoutPageProps {
  cartItems: CartItem[];
  appliedVoucher: Voucher | null;
  currentUser: User;
  onPlaceOrder: (order: Order) => void;
  onClearCart: () => void;
  onNavigateToView: (view: string) => void;
  onAddAuditLog: (action: string, details: string) => void;
  onUpdateUserBalance: (newBalance: number) => void;
}

export default function CheckoutPage({
  cartItems,
  appliedVoucher,
  currentUser,
  onPlaceOrder,
  onClearCart,
  onNavigateToView,
  onAddAuditLog,
  onUpdateUserBalance,
}: CheckoutPageProps) {
  // Shipping details form
  const [shippingName, setShippingName] = useState(currentUser.name);
  const [shippingPhone, setShippingPhone] = useState("+62 812-3456-7890");
  const [shippingCity, setShippingCity] = useState("Jakarta Selatan");
  const [shippingPostal, setShippingPostal] = useState("12190");
  const [shippingStreet, setShippingStreet] = useState("Jl. Jendral Sudirman Kav 21");
  const [selectedCourier, setSelectedCourier] = useState("J&T Express");
  const [selectedPayment, setSelectedPayment] = useState("QRIS");

  // KiriminAja address and shipping states
  const [addressSearchQuery, setAddressSearchQuery] = useState("Jakarta Selatan");
  const [addressSearchResults, setAddressSearchResults] = useState<{ id: number; text: string }[]>([]);
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(419); // Default Jakarta Selatan ID
  const [isSearchingAddress, setIsSearchingAddress] = useState(false);
  const [showAddressDropdown, setShowAddressDropdown] = useState(false);

  // Dynamic Shipping rates loaded from KiriminAja Node SDK on server
  const [shippingRates, setShippingRates] = useState<{
    courier: string;
    service: string;
    cost: number;
    etd: string;
    description: string;
  }[]>([
    { courier: "J&T Express", service: "EZ", cost: 15000, etd: "2-3 Hari", description: "Reguler EZ" },
    { courier: "JNE REG", service: "REG", cost: 18000, etd: "1-2 Hari", description: "Layanan Reguler" },
    { courier: "SiCepat Gokil", service: "GOKIL", cost: 12000, etd: "4-6 Hari", description: "Kargo / Hemat" },
    { courier: "Biteship Sameday", service: "Sameday", cost: 35000, etd: "Hari Ini", description: "Sameday Instan" }
  ]);
  const [isCalculatingRates, setIsCalculatingRates] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.discountedPrice * item.quantity), 0);
  const discountVal = appliedVoucher ? appliedVoucher.discountValue : 0;

  const calculateShippingRates = async (destinationId: number) => {
    setIsCalculatingRates(true);
    try {
      const totalWeight = cartItems.reduce((acc, item) => acc + (1000 * item.quantity), 0); // assume 1kg per item
      const totalValue = subtotal;

      const res = await fetch("/api/kiriminaja/shipping-price", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: 501, // Sleman PT Fas Technology Solutions base origin
          destination: destinationId,
          weight: totalWeight,
          itemValue: totalValue,
          couriers: ["jne", "jnt", "sicepat"]
        })
      });

      const data = await res.json();
      if (data.success && data.rates) {
        setShippingRates(data.rates);
        // Auto-select first available rate if current carrier not found in new rates
        const carrierNames = data.rates.map((r: any) => r.courier);
        if (!carrierNames.includes(selectedCourier) && data.rates.length > 0) {
          setSelectedCourier(data.rates[0].courier);
        }
      }
    } catch (err) {
      console.error("Failed to calculate shipping rates from KiriminAja:", err);
    } finally {
      setIsCalculatingRates(false);
    }
  };

  const handleAddressSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAddressSearchQuery(val);
    setShippingCity(val);
    
    if (val.trim().length >= 3) {
      setIsSearchingAddress(true);
      setShowAddressDropdown(true);
      try {
        const res = await fetch(`/api/kiriminaja/search-address?q=${encodeURIComponent(val)}`);
        const data = await res.json();
        setAddressSearchResults(data);
      } catch (err) {
        console.error("Failed to fetch addresses from KiriminAja:", err);
      } finally {
        setIsSearchingAddress(false);
      }
    } else {
      setAddressSearchResults([]);
      setShowAddressDropdown(false);
    }
  };

  const handleSelectAddress = (item: { id: number; text: string }) => {
    setAddressSearchQuery(item.text);
    setShippingCity(item.text);
    setSelectedDistrictId(item.id);
    setShowAddressDropdown(false);
    calculateShippingRates(item.id);
  };

  React.useEffect(() => {
    calculateShippingRates(selectedDistrictId);
  }, []);

  const getSelectedShippingCost = () => {
    const rate = shippingRates.find(r => r.courier === selectedCourier);
    return rate ? rate.cost : 15000;
  };

  const shippingCost = getSelectedShippingCost();
  const finalTotal = Math.max(0, subtotal - discountVal + shippingCost);

  // Gateway Simulation States
  const [isPaying, setIsPaying] = useState(false);
  const [showSimulatedGateway, setShowSimulatedGateway] = useState(false);
  const [vaNumber, setVaNumber] = useState("");
  const [paymentDone, setPaymentDone] = useState(false);

  const handlePlaceOrderClick = (e: React.FormEvent) => {
    e.preventDefault();
    // Trigger simulated Midtrans / Xendit Payment Window
    if (selectedPayment.includes("Virtual Account")) {
      setVaNumber(`88019${Math.floor(1000000000 + Math.random() * 9000000000)}`);
    }
    setShowSimulatedGateway(true);
  };

  const handleConfirmSimulatedPayment = () => {
    setIsPaying(true);
    
    setTimeout(() => {
      // Simulate Successful callback from Midtrans / Xendit
      const newOrder: Order = {
        id: `order-tx-${Date.now()}`,
        buyerId: currentUser.id,
        buyerName: shippingName,
        items: [...cartItems],
        totalAmount: subtotal,
        discountAmount: discountVal,
        shippingFee: shippingCost,
        finalAmount: finalTotal,
        shippingCarrier: selectedCourier,
        paymentMethod: selectedPayment,
        status: OrderStatus.PROCESSING, // Approved and paid!
        createdAt: new Date().toISOString()
      };

      // update user balance if they paid using their active store wallet
      if (selectedPayment === "Wallet Saldo") {
        if (currentUser.balance < finalTotal) {
          alert("Saldo Anda tidak mencukupi! Silakan pilih pembayaran Virtual Account / QRIS.");
          setIsPaying(false);
          setShowSimulatedGateway(false);
          return;
        }
        onUpdateUserBalance(currentUser.balance - finalTotal);
      }

      onPlaceOrder(newOrder);
      onAddAuditLog("PAYMENT_SUCCESS", `Payment success for order: ${newOrder.id} amount: Rp${finalTotal.toLocaleString("id-ID")} via ${selectedPayment}`);
      onClearCart();
      
      setPaymentDone(true);
      setIsPaying(false);
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-left animate-fadeIn">
      
      {paymentDone ? (
        // TRANSACTION SUCCESS CARD VIEW
        <div className="max-w-md mx-auto text-center py-16 p-8 border border-slate-100 bg-white rounded-3xl space-y-6">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
            <CheckCircle2 className="w-9 h-9 fill-current text-emerald-500" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-slate-950">Pembayaran Sukses!</h1>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Pesanan Anda telah berhasil diverifikasi otomatis oleh Midtrans & PT Fas Technology Solutions. Pesanan saat ini sedang dikemas dan diproses oleh seller UMKM.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl text-xs text-left space-y-2 font-semibold">
            <div className="flex justify-between text-slate-500">
              <span>Metode Pembayaran:</span>
              <span className="text-slate-900 font-bold">{selectedPayment}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Total Transaksi:</span>
              <span className="text-slate-900 font-bold">Rp{finalTotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Status Order:</span>
              <span className="text-emerald-600 font-black">DIPROSES (PAID)</span>
            </div>
          </div>

          <button
            id="back-to-home-success"
            onClick={() => onNavigateToView("home")}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition cursor-pointer"
          >
            Kembali Ke Beranda
          </button>
        </div>
      ) : (
        // MAIN CHECKOUT FORM
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <button
              id="back-to-cart-btn"
              onClick={() => onNavigateToView("cart")}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <h1 className="text-2xl font-black text-slate-900">Checkout & Formulir Pengiriman</h1>
          </div>

          <form onSubmit={handlePlaceOrderClick} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Delivery address & courier details */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Address Section */}
              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-50 pb-3">
                  <MapPin className="w-4.5 h-4.5 text-blue-600" />
                  <span>Alamat Pengiriman Pembeli</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Nama Lengkap Penerima:</label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={shippingName}
                      onChange={(e) => setShippingName(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 p-2.5 bg-slate-50/50 rounded-xl"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Nomor Telepon Handphone:</label>
                    <input
                      id="checkout-phone"
                      type="text"
                      value={shippingPhone}
                      onChange={(e) => setShippingPhone(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 p-2.5 bg-slate-50/50 rounded-xl"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1 relative">
                    <label className="text-[10px] font-black uppercase text-slate-400">Kota / Kecamatan (KiriminAja API):</label>
                    <div className="relative">
                      <input
                        id="checkout-city"
                        type="text"
                        value={addressSearchQuery}
                        onChange={handleAddressSearchChange}
                        onFocus={() => { if (addressSearchQuery.trim().length >= 3) setShowAddressDropdown(true); }}
                        placeholder="Ketik minimal 3 huruf (cth: Sleman, Cilandak)"
                        className="w-full text-xs font-semibold border border-slate-200 p-2.5 bg-slate-50/50 rounded-xl pr-8 text-slate-900"
                        required
                      />
                      {isSearchingAddress && (
                        <div className="absolute right-3 top-3">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-400" />
                        </div>
                      )}
                    </div>
                    {showAddressDropdown && addressSearchResults.length > 0 && (
                      <div className="absolute z-30 left-0 right-0 mt-1 max-h-48 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-lg text-xs font-semibold">
                        {addressSearchResults.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleSelectAddress(item)}
                            className="p-2.5 hover:bg-blue-50 cursor-pointer border-b border-slate-50 transition text-slate-700 hover:text-slate-900"
                          >
                            {item.text}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Kode Pos:</label>
                    <input
                      id="checkout-postal"
                      type="text"
                      value={shippingPostal}
                      onChange={(e) => setShippingPostal(e.target.value)}
                      className="w-full text-xs font-semibold border border-slate-200 p-2.5 bg-slate-50/50 rounded-xl"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase text-slate-400">Nama Jalan & No Rumah (Alamat Detail):</label>
                  <input
                    id="checkout-street"
                    type="text"
                    value={shippingStreet}
                    onChange={(e) => setShippingStreet(e.target.value)}
                    className="w-full text-xs font-semibold border border-slate-200 p-2.5 bg-slate-50/50 rounded-xl"
                    required
                  />
                </div>
              </div>

              {/* Courier service Selector */}
              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-50 pb-3">
                  <Truck className="w-4.5 h-4.5 text-blue-600" />
                  <span>Jasa Ekspedisi Logistik Terintegrasi (KiriminAja SDK)</span>
                </h3>

                {isCalculatingRates ? (
                  <div className="py-8 flex flex-col items-center justify-center space-y-2">
                    <RefreshCw className="w-6 h-6 animate-spin text-blue-600" />
                    <p className="text-xs text-slate-500 font-bold">Menghitung ongkos kirim KiriminAja...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {shippingRates.map((item) => (
                      <label
                        key={item.courier}
                        className={`p-4 border rounded-2xl flex items-center justify-between cursor-pointer transition ${
                          selectedCourier === item.courier
                            ? "border-blue-600 bg-blue-50/30"
                            : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <div className="flex items-center space-x-3 text-left">
                          <input
                            id={`courier-radio-${item.courier.replace(/\s+/g, '-').toLowerCase()}`}
                            type="radio"
                            name="courier"
                            value={item.courier}
                            checked={selectedCourier === item.courier}
                            onChange={(e) => setSelectedCourier(e.target.value)}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <div>
                            <p className="font-bold text-xs text-slate-900">{item.courier}</p>
                            <p className="text-[10px] text-slate-400 font-bold">{item.description} ({item.etd})</p>
                          </div>
                        </div>
                        <span className="font-extrabold text-xs text-slate-900">
                          Rp{item.cost.toLocaleString("id-ID")}
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Payment Methods */}
              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-4">
                <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-1.5 border-b border-slate-50 pb-3">
                  <CreditCard className="w-4.5 h-4.5 text-blue-600" />
                  <span>Sistem Gerbang Pembayaran Terintegrasi (Midtrans / Xendit)</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                  {[
                    { key: "QRIS", name: "QRIS Otomatis (ShopeePay/Gopay/OVO)", icon: QrCode },
                    { key: "BCA Virtual Account", name: "BCA Virtual Account", icon: CreditCard },
                    { key: "Mandiri Virtual Account", name: "Mandiri Virtual Account", icon: CreditCard },
                    { key: "Wallet Saldo", name: `FasStore Wallet (Saldo: Rp${currentUser.balance.toLocaleString("id-ID")})`, icon: CreditCard },
                  ].map((pay) => {
                    const Icon = pay.icon;
                    return (
                      <label
                        key={pay.key}
                        className={`p-4 border rounded-2xl flex items-center gap-3 cursor-pointer transition ${
                          selectedPayment === pay.key
                            ? "border-blue-600 bg-blue-50/30"
                            : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        <input
                          id={`payment-radio-${pay.key.replace(/\s+/g, '-').toLowerCase()}`}
                          type="radio"
                          name="payment"
                          value={pay.key}
                          checked={selectedPayment === pay.key}
                          onChange={(e) => setSelectedPayment(e.target.value)}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900">{pay.key}</p>
                          <p className="text-[10px] text-slate-400 font-bold">{pay.name}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Checkout Summary sticky box */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 bg-white border border-slate-100 rounded-2xl shadow-3xs space-y-4 sticky top-24">
                <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider">Detail Pesanan Anda</h3>
                
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}-${item.selectedVariation}`} className="flex justify-between text-xs gap-4 font-semibold text-slate-700">
                      <span className="line-clamp-1 flex-1">{item.product.name} ({item.quantity}x)</span>
                      <span>Rp{(item.product.discountedPrice * item.quantity).toLocaleString("id-ID")}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-50 pt-3.5 space-y-2 text-xs font-semibold text-slate-500">
                  <div className="flex justify-between">
                    <span>Subtotal Produk</span>
                    <span>Rp{subtotal.toLocaleString("id-ID")}</span>
                  </div>
                  {appliedVoucher && (
                    <div className="flex justify-between text-rose-600 font-bold">
                      <span>Voucher Discount</span>
                      <span>-Rp{discountVal.toLocaleString("id-ID")}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Ongkos Kirim ({selectedCourier})</span>
                    <span>Rp{shippingCost.toLocaleString("id-ID")}</span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3.5 flex justify-between items-center">
                  <span className="text-xs font-black text-slate-900 uppercase">Total Pembayaran:</span>
                  <span className="text-lg font-black text-slate-950">
                    Rp{finalTotal.toLocaleString("id-ID")}
                  </span>
                </div>

                <button
                  id="checkout-pay-btn"
                  type="submit"
                  className="w-full p-3.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <span>Beli & Bayar Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex gap-2 items-center justify-center pt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 fill-current" />
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase">Safe & Encrypted Checkout</span>
                </div>
              </div>
            </div>

          </form>
        </div>
      )}

      {/* Midtrans / Xendit Simulated Payment Modal Interface */}
      {showSimulatedGateway && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 animate-scaleUp">
            
            {/* Header */}
            <div className="p-5 bg-slate-900 text-white flex justify-between items-center text-left">
              <div>
                <h3 className="font-extrabold text-sm text-white">Simulated Payment Gateway</h3>
                <p className="text-[10px] text-slate-400 font-mono">Channel: Midtrans Enterprise</p>
              </div>
              <button 
                id="close-sim-payment-btn"
                onClick={() => setShowSimulatedGateway(false)} 
                className="text-xs font-bold text-slate-400 hover:text-white"
              >
                Batal
              </button>
            </div>

            {/* Core Body details */}
            <div className="p-6 text-center space-y-6 text-slate-800 text-xs font-semibold">
              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Total Tagihan Anda:</span>
                <span className="text-2xl font-black text-slate-950 block">Rp{finalTotal.toLocaleString("id-ID")}</span>
              </div>

              {selectedPayment === "QRIS" ? (
                <div className="space-y-4">
                  <div className="w-44 h-44 border border-slate-200 rounded-2xl mx-auto flex items-center justify-center bg-white p-3 shadow-xs">
                    {/* Mock high-contrast QR barcode representation */}
                    <div className="w-full h-full bg-slate-900 rounded-lg flex items-center justify-center text-white">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest leading-normal p-3">FASSTORE QRIS CODE</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 font-bold leading-normal">
                    Silakan scan QRIS di atas menggunakan ShopeePay, Gopay, OVO, atau Dana Anda.
                  </p>
                </div>
              ) : selectedPayment.includes("Virtual Account") ? (
                <div className="space-y-3.5 text-left">
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl space-y-1">
                    <span className="text-[10px] text-slate-400 font-black uppercase">Nomor Virtual Account BCA/Mandiri:</span>
                    <div className="flex items-center justify-between gap-2.5">
                      <span className="text-lg font-mono font-black text-blue-900 tracking-wider">{vaNumber}</span>
                      <button
                        id="copy-va-btn"
                        type="button"
                        onClick={() => alert("Nomor VA disalin!")}
                        className="px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-[10px] font-black rounded-lg"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-normal font-bold">
                    Lakukan transfer tepat sesuai nominal tagihan ke nomor Virtual Account di atas. Transaksi diperiksa otomatis.
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 text-left p-4 bg-slate-50 rounded-2xl border">
                  <p className="text-xs text-slate-600">Anda memilih pembayaran instan via **FasStore Wallet Saldo**.</p>
                  <p className="text-xs text-slate-500 font-bold">Dana akan langsung ditarik dari saldo Anda.</p>
                </div>
              )}

              <button
                id="sim-gateway-pay-now-btn"
                onClick={handleConfirmSimulatedPayment}
                disabled={isPaying}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                {isPaying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Memverifikasi Pembayaran...</span>
                  </>
                ) : (
                  <>
                    <ClipboardCheck className="w-4 h-4" />
                    <span>Bayar Sekarang (Simulate Success)</span>
                  </>
                )}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

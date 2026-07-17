import React, { useState, useEffect, useMemo } from "react";
import { 
  TrendingUp, Eye, MousePointerClick, Target, DollarSign, Sparkles, 
  Plus, Play, Pause, AlertCircle, RefreshCw, BarChart4, ChevronRight, HelpCircle, 
  Check, CheckCircle2, Sliders, Info, Percent, Sparkle
} from "lucide-react";
import { Product } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface AdCampaign {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  type: "Search Ads" | "Homepage Ads" | "Recommendation Ads" | "Flash Sale Ads";
  dailyBudget: number;
  cpcBid: number;
  status: "ACTIVE" | "PAUSED";
  impressions: number;
  clicks: number;
  conversions: number;
}

interface AdsManagerProps {
  products: Product[];
  storeName: string;
  onAddAuditLog?: (action: string, details: string) => void;
}

export default function AdsManager({ products, storeName, onAddAuditLog }: AdsManagerProps) {
  // Get seller's products
  const sellerProducts = useMemo(() => {
    const filtered = products.filter(p => p.storeName === storeName);
    // If no products match, fallback to some default ones so the UI is interactive
    return filtered.length > 0 ? filtered : products.slice(0, 5);
  }, [products, storeName]);

  // Initial Campaigns State
  const [campaigns, setCampaigns] = useState<AdCampaign[]>(() => {
    return [
      {
        id: "CAM-101",
        productId: sellerProducts[0]?.id || "prod-1",
        productName: sellerProducts[0]?.name || "Kopi Arabika Kerinci Honey Process",
        productImage: sellerProducts[0]?.imageUrl || "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
        type: "Search Ads",
        dailyBudget: 50000,
        cpcBid: 1500,
        status: "ACTIVE",
        impressions: 12450,
        clicks: 382,
        conversions: 18,
      },
      {
        id: "CAM-102",
        productId: sellerProducts[1]?.id || "prod-2",
        productName: sellerProducts[1]?.name || "Kemeja Batik Tulis Sutra",
        productImage: sellerProducts[1]?.imageUrl || "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
        type: "Homepage Ads",
        dailyBudget: 120000,
        cpcBid: 2500,
        status: "ACTIVE",
        impressions: 24890,
        clicks: 812,
        conversions: 34,
      },
      {
        id: "CAM-103",
        productId: sellerProducts[2]?.id || "prod-3",
        productName: sellerProducts[2]?.name || "Madu Hutan Sumbawa Murni",
        productImage: sellerProducts[2]?.imageUrl || "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500",
        type: "Recommendation Ads",
        dailyBudget: 35000,
        cpcBid: 1200,
        status: "PAUSED",
        impressions: 5120,
        clicks: 142,
        conversions: 5,
      }
    ];
  });

  // State for real-time simulation
  const [isSimulating, setIsSimulating] = useState(true);
  const [recentLiveUpdates, setRecentLiveUpdates] = useState<{ [campaignId: string]: { type: "click" | "view" | "conv"; count: number } }>({});

  // Active Tab for Metrics Chart
  const [chartMetric, setChartMetric] = useState<"impressions" | "ctr" | "conversions">("impressions");

  // Create Campaign State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState(sellerProducts[0]?.id || "");
  const [adType, setAdType] = useState<AdCampaign["type"]>("Search Ads");
  const [dailyBudget, setDailyBudget] = useState(50000);
  const [cpcBid, setCpcBid] = useState(1500);
  const [isSuccessCreated, setIsSuccessCreated] = useState(false);

  // Edit Budget State
  const [editingCampaignId, setEditingCampaignId] = useState<string | null>(null);
  const [editBudgetAmount, setEditBudgetAmount] = useState<number>(0);
  const [editBidAmount, setEditBidAmount] = useState<number>(0);

  // Simulated live counter updates
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // Pick a random campaign that is active
      const activeCamps = campaigns.filter(c => c.status === "ACTIVE");
      if (activeCamps.length === 0) return;

      const randomCamp = activeCamps[Math.floor(Math.random() * activeCamps.length)];
      
      // Determine what to simulate: view (80%), click (18%), conversion (2%)
      const rand = Math.random();
      let updateType: "click" | "view" | "conv" = "view";
      let increment = 1;

      if (rand > 0.98) {
        updateType = "conv";
      } else if (rand > 0.8) {
        updateType = "click";
      } else {
        updateType = "view";
        increment = Math.floor(Math.random() * 8) + 3; // add 3-10 impressions
      }

      setCampaigns(prev => prev.map(c => {
        if (c.id === randomCamp.id) {
          return {
            ...c,
            impressions: c.impressions + (updateType === "view" ? increment : 0),
            clicks: c.clicks + (updateType === "click" ? 1 : 0),
            conversions: c.conversions + (updateType === "conv" ? 1 : 0),
          };
        }
        return c;
      }));

      // Trigger temporary badge in UI
      setRecentLiveUpdates(prev => ({
        ...prev,
        [randomCamp.id]: { type: updateType, count: (prev[randomCamp.id]?.count || 0) + increment }
      }));

      // Clear update indicator after 1.5s
      setTimeout(() => {
        setRecentLiveUpdates(prev => {
          const copy = { ...prev };
          delete copy[randomCamp.id];
          return copy;
        });
      }, 1500);

    }, 3000);

    return () => clearInterval(interval);
  }, [isSimulating, campaigns]);

  // Overall aggregate metrics
  const aggregates = useMemo(() => {
    let totalSpend = 0;
    let totalImpressions = 0;
    let totalClicks = 0;
    let totalConversions = 0;

    campaigns.forEach(c => {
      totalSpend += c.clicks * c.cpcBid;
      totalImpressions += c.impressions;
      totalClicks += c.clicks;
      totalConversions += c.conversions;
    });

    const averageCtr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0;
    const averageConvRate = totalClicks > 0 ? (totalConversions / totalClicks) * 100 : 0;

    // Simulate ROAS / ROI: Average order value of local products is ~Rp125.000
    const estimatedRevenue = totalConversions * 125000;
    const roas = totalSpend > 0 ? (estimatedRevenue / totalSpend) * 100 : 0;

    return {
      totalSpend,
      totalImpressions,
      totalClicks,
      totalConversions,
      averageCtr,
      averageConvRate,
      estimatedRevenue,
      roas
    };
  }, [campaigns]);

  // Handler for budget changes
  const handleSaveBudget = (id: string, budget: number, bid: number) => {
    const campaign = campaigns.find(c => c.id === id);
    if (!campaign) return;

    setCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        return { ...c, dailyBudget: budget, cpcBid: bid };
      }
      return c;
    }));

    if (onAddAuditLog) {
      onAddAuditLog(
        "UPDATE_CAMPAIGN_BUDGET",
        `Seller adjusted daily budget to Rp${budget.toLocaleString("id-ID")} & CPC to Rp${bid.toLocaleString("id-ID")} for campaign ${id} (${campaign.productName}).`
      );
    }

    setEditingCampaignId(null);
  };

  // Handler for campaign status toggle
  const handleToggleStatus = (id: string) => {
    setCampaigns(prev => prev.map(c => {
      if (c.id === id) {
        const newStatus = c.status === "ACTIVE" ? "PAUSED" : "ACTIVE";
        if (onAddAuditLog) {
          onAddAuditLog(
            "TOGGLE_CAMPAIGN_STATUS",
            `Seller changed status of campaign ${id} (${c.productName}) to ${newStatus}.`
          );
        }
        return { ...c, status: newStatus };
      }
      return c;
    }));
  };

  // Handler for creating a campaign
  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    const product = products.find(p => p.id === selectedProductId);
    if (!product) return;

    const newCamp: AdCampaign = {
      id: `CAM-${Math.floor(100 + Math.random() * 900)}`,
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      type: adType,
      dailyBudget: dailyBudget,
      cpcBid: cpcBid,
      status: "ACTIVE",
      impressions: 120, // initial simulated views
      clicks: 4,
      conversions: 0,
    };

    setCampaigns(prev => [newCamp, ...prev]);
    setIsSuccessCreated(true);

    if (onAddAuditLog) {
      onAddAuditLog(
        "CREATE_AD_CAMPAIGN",
        `Seller launched a new ${adType} campaign for "${product.name}" with a daily budget of Rp${dailyBudget.toLocaleString("id-ID")}.`
      );
    }

    setTimeout(() => {
      setIsSuccessCreated(false);
      setShowCreateModal(false);
    }, 2000);
  };

  // Helper mock chart data
  const chartData = useMemo(() => {
    const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
    return days.map((day, index) => {
      // Distribute metrics across days based on aggregate ratios
      const factor = (index + 2) / 8 + (Math.sin(index) * 0.15); // wavy simulation
      const baseImpressions = Math.round(aggregates.totalImpressions * 0.14 * factor);
      const baseClicks = Math.round(aggregates.totalClicks * 0.14 * factor);
      const baseConversions = Math.round(aggregates.totalConversions * 0.14 * factor);
      const ctr = baseImpressions > 0 ? (baseClicks / baseImpressions) * 100 : 0;

      return {
        day,
        impressions: baseImpressions,
        clicks: baseClicks,
        conversions: baseConversions,
        ctr: parseFloat(ctr.toFixed(2))
      };
    });
  }, [aggregates]);

  // Max value for SVG scaling
  const maxChartValue = useMemo(() => {
    if (chartMetric === "impressions") {
      return Math.max(...chartData.map(d => d.impressions)) || 1000;
    } else if (chartMetric === "ctr") {
      return Math.max(...chartData.map(d => d.ctr)) || 5;
    } else {
      return Math.max(...chartData.map(d => d.conversions)) || 50;
    }
  }, [chartData, chartMetric]);

  return (
    <div className="space-y-6 text-left" id="ads-manager-container">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <span>Fas Ads Manager v2.0</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            Tingkatkan omzet produk lokal Anda. Pantau CTR, konversi penjualan, dan kelola budget harian secara real-time.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                isSimulating 
                  ? "bg-white text-blue-600 shadow-3xs" 
                  : "text-slate-500 hover:text-slate-800"
              }`}
              id="btn-toggle-simulation"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? "animate-spin" : ""}`} />
              <span>{isSimulating ? "Real-time Live" : "Simulasi Jeda"}</span>
            </button>
          </div>
          <button
            onClick={() => {
              setSelectedProductId(sellerProducts[0]?.id || "");
              setDailyBudget(50000);
              setCpcBid(1500);
              setShowCreateModal(true);
            }}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer"
            id="btn-launch-campaign"
          >
            <Plus className="w-4 h-4" />
            <span>Promosikan Produk</span>
          </button>
        </div>
      </div>

      {/* Real-time Counters Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs hover:border-blue-100 transition relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Ad Spend (Anggaran Terpakai)</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                Rp{aggregates.totalSpend.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:scale-110 transition">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 font-semibold flex items-center gap-1">
            <span className="text-blue-600 font-black">ROI {(aggregates.roas).toFixed(0)}%</span>
            <span>Est. Omzet Rp{aggregates.estimatedRevenue.toLocaleString("id-ID")}</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs hover:border-blue-100 transition relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Total Impressions (Tayangan)</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {aggregates.totalImpressions.toLocaleString("id-ID")} <span className="text-xs text-slate-400 font-medium">kali</span>
              </span>
            </div>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:scale-110 transition">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 font-semibold flex items-center gap-1">
            <span className="text-indigo-600 font-black">{aggregates.totalClicks.toLocaleString("id-ID")} klik</span>
            <span>di halaman catalog & search</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs hover:border-blue-100 transition relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-pink-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Click-Through Rate (CTR)</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {aggregates.averageCtr.toFixed(2)}%
              </span>
            </div>
            <div className="p-2 bg-pink-50 text-pink-600 rounded-lg group-hover:scale-110 transition">
              <MousePointerClick className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 font-semibold flex items-center gap-1">
            <span className="text-pink-600 font-black">Industri Avg: 2.1%</span>
            <span>Performa iklan Anda unggul</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-100 shadow-3xs hover:border-blue-100 transition relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Conversions (Ad Sales)</span>
              <span className="text-2xl font-black text-slate-900 mt-1 block">
                {aggregates.totalConversions} <span className="text-xs text-slate-400 font-medium">pesanan</span>
              </span>
            </div>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:scale-110 transition">
              <Target className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 font-semibold flex items-center gap-1">
            <span className="text-emerald-600 font-black">CVR {aggregates.averageConvRate.toFixed(1)}%</span>
            <span>Konversi dari pengunjung ke pembeli</span>
          </div>
        </div>
      </div>

      {/* Main Layout (Left: Chart Visualizer, Right: Campaigns List) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Metric Chart Visualizer Card */}
        <div className="lg:col-span-1 p-5 rounded-3xl bg-white border border-slate-100 shadow-3xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-slate-900 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <BarChart4 className="w-4 h-4 text-slate-500" />
                <span>Tren Kinerja 7 Hari</span>
              </h3>
              <div className="flex gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {(["impressions", "ctr", "conversions"] as const).map((metric) => (
                  <button
                    key={metric}
                    onClick={() => setChartMetric(metric)}
                    className={`px-2 py-1 rounded-md text-[9px] font-black uppercase transition-all duration-300 cursor-pointer ${
                      chartMetric === metric 
                        ? "bg-white text-slate-900 shadow-3xs" 
                        : "text-slate-400 hover:text-slate-700"
                    }`}
                    id={`chart-btn-${metric}`}
                  >
                    {metric === "ctr" ? "CTR" : metric === "impressions" ? "Imp" : "Conv"}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Responsive SVG Chart */}
            <div className="relative pt-6 h-56 flex flex-col justify-end">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 350 180">
                {/* Gridlines */}
                {[0, 0.25, 0.5, 0.75, 1].map((val, idx) => (
                  <line
                    key={idx}
                    x1="25"
                    y1={20 + (1 - val) * 120}
                    x2="335"
                    y2={20 + (1 - val) * 120}
                    stroke="#f1f5f9"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Draw SVG Line Path based on metric */}
                {(() => {
                  const points = chartData.map((d, index) => {
                    const x = 35 + (index * 47);
                    const rawVal = chartMetric === "impressions" ? d.impressions : chartMetric === "ctr" ? d.ctr : d.conversions;
                    const y = 140 - ((rawVal / maxChartValue) * 110);
                    return { x, y, rawVal };
                  });

                  const pathD = points.reduce((acc, p, idx) => {
                    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
                  }, "");

                  const areaD = points.length > 0 
                    ? `${pathD} L ${points[points.length - 1].x} 140 L ${points[0].x} 140 Z` 
                    : "";

                  const strokeColor = chartMetric === "impressions" ? "#4f46e5" : chartMetric === "ctr" ? "#ec4899" : "#10b981";
                  const fillColor = chartMetric === "impressions" ? "rgba(79, 70, 229, 0.08)" : chartMetric === "ctr" ? "rgba(236, 72, 153, 0.08)" : "rgba(16, 185, 129, 0.08)";

                  return (
                    <g>
                      {/* Area Fill */}
                      <path d={areaD} fill={fillColor} />
                      
                      {/* Line Stroke */}
                      <path
                        d={pathD}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-all duration-700 ease-in-out"
                      />

                      {/* Points Circles */}
                      {points.map((p, idx) => (
                        <g key={idx} className="group/dot cursor-pointer">
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="5"
                            fill="#ffffff"
                            stroke={strokeColor}
                            strokeWidth="2.5"
                          />
                          <circle
                            cx={p.x}
                            cy={p.y}
                            r="9"
                            fill={strokeColor}
                            fillOpacity="0"
                            className="hover:fill-opacity-15 transition duration-300"
                          />
                          {/* Tooltip on Hover */}
                          <foreignObject x={p.x - 30} y={p.y - 30} width="60" height="24" className="overflow-visible opacity-0 hover:opacity-100 group-hover/dot:opacity-100 transition-opacity duration-300 pointer-events-none">
                            <div className="bg-slate-900 text-[8px] font-bold text-white text-center py-0.5 px-1 rounded-sm shadow-sm">
                              {chartMetric === "ctr" ? `${p.rawVal}%` : chartMetric === "impressions" ? p.rawVal.toLocaleString() : p.rawVal}
                            </div>
                          </foreignObject>
                        </g>
                      ))}
                    </g>
                  );
                })()}

                {/* X Axis labels */}
                {chartData.map((d, index) => (
                  <text
                    key={index}
                    x={35 + (index * 47)}
                    y="162"
                    fill="#94a3b8"
                    fontSize="9"
                    fontWeight="700"
                    textAnchor="middle"
                  >
                    {d.day.substring(0, 3)}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100 mt-4 space-y-2">
            <h4 className="text-[10px] font-black uppercase text-blue-800 flex items-center gap-1">
              <Sparkle className="w-3.5 h-3.5 text-blue-600" />
              <span>AI Rekomendasi Budaya Iklan</span>
            </h4>
            <p className="text-[10px] text-slate-600 font-medium leading-relaxed">
              Menaikkan anggaran harian sebesar <strong className="text-blue-700 font-extrabold">Rp25.000</strong> pada hari Jumat s/d Minggu diproyeksikan mampu mendongkrak CTR toko hingga <strong className="text-emerald-600 font-black">+18%</strong> karena lonjakan traffic weekend.
            </p>
          </div>
        </div>

        {/* Active Promoted Products & Budget Manager Table */}
        <div className="lg:col-span-2 p-5 rounded-3xl bg-white border border-slate-100 shadow-3xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <div>
              <h3 className="font-extrabold text-slate-950 text-sm">Kampanye Promosi Aktif ({campaigns.length})</h3>
              <p className="text-[11px] text-slate-400 font-semibold">Tinjau metrik tiap produk yang diiklankan secara mandiri.</p>
            </div>
            <span className="text-[10px] text-slate-400 font-bold bg-slate-50 border border-slate-100 px-2 py-1 rounded-md">
              Mata Uang: IDR (Rp)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-slate-600 border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/40 text-[10px] uppercase font-black text-slate-400">
                  <th className="p-3">Info Produk</th>
                  <th className="p-3">Penempatan</th>
                  <th className="p-3">Impressions & Klik</th>
                  <th className="p-3">Budget / Bid</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {campaigns.map((camp) => {
                  const isCampEditing = editingCampaignId === camp.id;
                  const adSpend = camp.clicks * camp.cpcBid;
                  const adCtr = camp.impressions > 0 ? (camp.clicks / camp.impressions) * 100 : 0;
                  const adCvr = camp.clicks > 0 ? (camp.conversions / camp.clicks) * 100 : 0;
                  const isLiveUpdate = recentLiveUpdates[camp.id];

                  return (
                    <tr key={camp.id} className="hover:bg-slate-50/20 transition group">
                      {/* Product details */}
                      <td className="p-3 max-w-[180px]">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={camp.productImage}
                              alt=""
                              className="w-10 h-10 rounded-xl object-cover bg-slate-100 shrink-0 border border-slate-100"
                              referrerPolicy="no-referrer"
                            />
                            {/* Live traffic pulse */}
                            {camp.status === "ACTIVE" && isSimulating && (
                              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                              </span>
                            )}
                          </div>
                          <div className="truncate">
                            <p className="font-extrabold text-slate-900 truncate">{camp.productName}</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`px-1.5 py-0.5 text-[8px] font-black rounded-md uppercase border ${
                                camp.status === "ACTIVE" 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                  : "bg-slate-100 text-slate-400 border-slate-200"
                              }`}>
                                {camp.status === "ACTIVE" ? "AKTIF" : "OFF"}
                              </span>
                              <span className="text-[9px] text-slate-400 font-mono">#{camp.id}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Penempatan */}
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 border border-slate-200 text-[9px] font-bold rounded-lg uppercase">
                          {camp.type}
                        </span>
                      </td>

                      {/* Impressions & Clicks details */}
                      <td className="p-3 relative">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{camp.impressions.toLocaleString()}</span>
                            <span className="text-[10px] text-slate-400">tayang</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-black text-slate-700">{camp.clicks}</span>
                            <span className="text-[10px] text-slate-400">klik ({adCtr.toFixed(1)}% CTR)</span>
                          </div>
                          <div className="text-[9px] text-emerald-600 font-black flex items-center gap-1">
                            <span>{camp.conversions} Conversions</span>
                            <span>•</span>
                            <span>{adCvr.toFixed(1)}% CVR</span>
                          </div>
                        </div>

                        {/* Real-time notification toast-let */}
                        <AnimatePresence>
                          {isLiveUpdate && (
                            <motion.span
                              initial={{ opacity: 0, y: 10, scale: 0.8 }}
                              animate={{ opacity: 1, y: -2, scale: 1 }}
                              exit={{ opacity: 0, y: -15 }}
                              className={`absolute right-4 top-2 text-[9px] font-black px-2 py-0.5 rounded-full shadow-3xs flex items-center gap-0.5 border ${
                                isLiveUpdate.type === "conv"
                                  ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                                  : isLiveUpdate.type === "click"
                                  ? "bg-pink-100 text-pink-800 border-pink-200"
                                  : "bg-indigo-100 text-indigo-800 border-indigo-200"
                              }`}
                            >
                              +{isLiveUpdate.count} {isLiveUpdate.type}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </td>

                      {/* Daily Budget & CPC Bidding editable block */}
                      <td className="p-3">
                        {isCampEditing ? (
                          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 max-w-[150px] space-y-2">
                            <div className="space-y-0.5">
                              <label className="text-[9px] text-slate-400 uppercase font-black">Budget Harian:</label>
                              <input
                                type="number"
                                step="5000"
                                value={editBudgetAmount}
                                onChange={(e) => setEditBudgetAmount(Math.max(10000, parseInt(e.target.value) || 0))}
                                className="w-full text-xs font-black p-1 bg-white border border-slate-200 rounded-md text-slate-900"
                                id={`edit-budget-input-${camp.id}`}
                              />
                            </div>
                            <div className="space-y-0.5">
                              <label className="text-[9px] text-slate-400 uppercase font-black">Bid per Klik (CPC):</label>
                              <input
                                type="number"
                                step="100"
                                value={editBidAmount}
                                onChange={(e) => setEditBidAmount(Math.max(200, parseInt(e.target.value) || 0))}
                                className="w-full text-xs font-black p-1 bg-white border border-slate-200 rounded-md text-slate-900"
                                id={`edit-bid-input-${camp.id}`}
                              />
                            </div>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => handleSaveBudget(camp.id, editBudgetAmount, editBidAmount)}
                                className="flex-1 py-1 bg-blue-600 text-white font-black text-[9px] rounded-md uppercase"
                                id={`save-budget-btn-${camp.id}`}
                              >
                                Simpan
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingCampaignId(null)}
                                className="px-1.5 py-1 bg-slate-200 text-slate-700 font-bold text-[9px] rounded-md uppercase"
                                id={`cancel-budget-btn-${camp.id}`}
                              >
                                Batal
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold">Budget Harian</p>
                              <p className="font-extrabold text-slate-900 text-xs">Rp{camp.dailyBudget.toLocaleString("id-ID")}/hari</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold">CPC Bid (Maks)</p>
                              <p className="font-bold text-blue-600 text-[10px]">Rp{camp.cpcBid} / klik</p>
                            </div>
                            <p className="text-[9px] text-slate-400 font-semibold italic">Terpakai: Rp{adSpend.toLocaleString("id-ID")}</p>
                          </div>
                        )}
                      </td>

                      {/* Status switch & Edit triggers */}
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Toggle Status Play/Pause */}
                          <button
                            onClick={() => handleToggleStatus(camp.id)}
                            title={camp.status === "ACTIVE" ? "Pause Kampanye" : "Play Kampanye"}
                            className={`p-1.5 rounded-lg border transition ${
                              camp.status === "ACTIVE"
                                ? "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100"
                                : "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                            }`}
                            id={`status-toggle-btn-${camp.id}`}
                          >
                            {camp.status === "ACTIVE" ? (
                              <Pause className="w-3.5 h-3.5" />
                            ) : (
                              <Play className="w-3.5 h-3.5 fill-emerald-600" />
                            )}
                          </button>

                          {/* Edit budget triggered parameters */}
                          <button
                            onClick={() => {
                              setEditingCampaignId(camp.id);
                              setEditBudgetAmount(camp.dailyBudget);
                              setEditBidAmount(camp.cpcBid);
                            }}
                            className="p-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg transition"
                            title="Manage Budget & Bid"
                            id={`edit-camp-btn-${camp.id}`}
                          >
                            <Sliders className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CREATE CAMPAIGN DIALOG MODAL */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-slate-100 text-left space-y-4"
              id="create-campaign-modal"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-extrabold text-slate-950 text-base">Buat Kampanye Promosi</h3>
                  <p className="text-xs text-slate-500 font-semibold">Tampilkan produk unggulan Anda di baris prioritas utama platform.</p>
                </div>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-lg"
                  id="close-modal-x"
                >
                  ✕
                </button>
              </div>

              {isSuccessCreated ? (
                <div className="p-6 text-center space-y-2 flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 animate-bounce" />
                  <h4 className="font-extrabold text-sm text-slate-900">Kampanye Ads Diluncurkan!</h4>
                  <p className="text-xs text-slate-500">Iklan Anda kini aktif mengudara di jaringan promosi FasStore.</p>
                </div>
              ) : (
                <form onSubmit={handleCreateCampaign} className="space-y-4">
                  {/* Select product to promote */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Pilih Produk Unggulan:</label>
                    <select
                      value={selectedProductId}
                      onChange={(e) => setSelectedProductId(e.target.value)}
                      className="w-full text-xs font-bold border border-slate-200 bg-slate-50 p-2.5 rounded-xl"
                      required
                      id="select-campaign-product"
                    >
                      <option value="" disabled>-- Pilih dari Katalog Toko --</option>
                      {sellerProducts.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (Rp{p.discountedPrice.toLocaleString("id-ID")})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Penempatan tipe ads */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400">Tipe Penempatan (Ad Format):</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { type: "Search Ads", desc: "Prioritas hasil pencarian kata kunci" },
                        { type: "Homepage Ads", desc: "Tampil eksklusif di beranda utama" },
                        { type: "Recommendation Ads", desc: "Rekomendasi di halaman produk lain" },
                        { type: "Flash Sale Ads", desc: "Ditampilkan di zona kilat diskon" }
                      ].map((item) => (
                        <button
                          key={item.type}
                          type="button"
                          onClick={() => setAdType(item.type as any)}
                          className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between ${
                            adType === item.type 
                              ? "bg-blue-50 border-blue-500 text-blue-700" 
                              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                          }`}
                          id={`format-option-${item.type.replace(/\s+/g, "-")}`}
                        >
                          <span className="text-[10px] font-extrabold block">{item.type}</span>
                          <span className="text-[8px] opacity-75 leading-tight block mt-1">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget & Bid Inputs */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">Budget Harian (Rp):</label>
                      <input
                        type="number"
                        min="10000"
                        step="5000"
                        value={dailyBudget}
                        onChange={(e) => setDailyBudget(Math.max(10000, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-bold border border-slate-200 bg-slate-50 p-2 rounded-xl"
                        required
                        id="input-campaign-budget"
                      />
                      <div className="flex gap-1 flex-wrap mt-1">
                        {[25000, 50000, 100000].map((preset) => (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setDailyBudget(preset)}
                            className="px-1.5 py-0.5 bg-slate-100 hover:bg-slate-200 rounded-md text-[8px] font-bold text-slate-600"
                          >
                            {preset / 1000}k
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-slate-400">CPC Bid per Klik (Rp):</label>
                      <input
                        type="number"
                        min="500"
                        step="100"
                        value={cpcBid}
                        onChange={(e) => setCpcBid(Math.max(500, parseInt(e.target.value) || 0))}
                        className="w-full text-xs font-bold border border-slate-200 bg-slate-50 p-2 rounded-xl"
                        required
                        id="input-campaign-bid"
                      />
                      <span className="text-[8px] text-slate-400 block mt-0.5 font-semibold">Saran Bid: Rp1.200 - Rp2.500</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                    <p className="text-[9px] text-slate-500 leading-normal font-medium">
                      Biaya akan dikurangi dari Saldo Toko merchant Anda hanya saat iklan mendapatkan <strong className="text-slate-800">klik nyata</strong> dari calon pembeli (Pay-per-Click system).
                    </p>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowCreateModal(false)}
                      className="flex-1 py-2.5 bg-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-300 transition"
                      id="btn-close-modal"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 bg-blue-600 text-white font-black text-xs rounded-xl hover:bg-blue-700 transition shadow-md"
                      id="btn-submit-campaign"
                    >
                      Luncurkan Iklan
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

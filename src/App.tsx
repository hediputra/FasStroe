import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import CatalogPage from "./components/CatalogPage";
import ProductDetail from "./components/ProductDetail";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import SellerDashboard from "./components/SellerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import PromoPage from "./components/PromoPage";
import WishlistPage from "./components/WishlistPage";
import AboutPage from "./components/AboutPage";
import BlogPage from "./components/BlogPage";
import ChatDrawer from "./components/ChatDrawer";
import Footer from "./components/Footer";
import ServiceMarketplace from "./components/ServiceMarketplace";
import LoyaltyAffiliate from "./components/LoyaltyAffiliate";

import { 
  User, UserRole, Product, SellerStore, CartItem, Voucher, 
  Order, OrderStatus, Article, AuditLog 
} from "./types";
import { 
  INITIAL_USER, INITIAL_PRODUCTS, INITIAL_STORES, INITIAL_ARTICLES, 
  INITIAL_AUDIT_LOGS, loadFromStorage, saveToStorage, vouchers 
} from "./mockData";

export default function App() {
  // 1. Authoritative persistent state variables
  const [currentUser, setCurrentUser] = useState<User>(() => loadFromStorage("currentUser", INITIAL_USER));
  const [products, setProducts] = useState<Product[]>(() => loadFromStorage("products", INITIAL_PRODUCTS));
  const [stores, setStores] = useState<SellerStore[]>(() => loadFromStorage("stores", INITIAL_STORES));
  const [cartItems, setCartItems] = useState<CartItem[]>(() => loadFromStorage("cartItems", []));
  const [wishlistedIds, setWishlistedIds] = useState<string[]>(() => loadFromStorage("wishlistedIds", []));
  const [orders, setOrders] = useState<Order[]>(() => loadFromStorage("orders", []));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => loadFromStorage("auditLogs", INITIAL_AUDIT_LOGS));
  const [articles, setArticles] = useState<Article[]>(() => loadFromStorage("articles", INITIAL_ARTICLES));

  // 2. Navigation & interaction states
  const [currentView, setCurrentView] = useState<string>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);
  const [checkoutVoucher, setCheckoutVoucher] = useState<Voucher | null>(null);

  // 3. Write updates back to local storage upon modification
  useEffect(() => { saveToStorage("currentUser", currentUser); }, [currentUser]);
  useEffect(() => { saveToStorage("products", products); }, [products]);
  useEffect(() => { saveToStorage("stores", stores); }, [stores]);
  useEffect(() => { saveToStorage("cartItems", cartItems); }, [cartItems]);
  useEffect(() => { saveToStorage("wishlistedIds", wishlistedIds); }, [wishlistedIds]);
  useEffect(() => { saveToStorage("orders", orders); }, [orders]);
  useEffect(() => { saveToStorage("auditLogs", auditLogs); }, [auditLogs]);
  useEffect(() => { saveToStorage("articles", articles); }, [articles]);

  // 4. Audit Log Event Creator
  const handleAddAuditLog = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userEmail: currentUser.email,
      action: action,
      details: details,
      timestamp: new Date().toISOString()
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // 5. User Role switcher triggers
  const handleSwitchRole = (newRole: UserRole) => {
    setCurrentUser((prev) => ({
      ...prev,
      role: newRole,
      // If switching to seller, make sure we have a seller-grade profile representation
      name: newRole === UserRole.SELLER ? "Kopi Kerinci Sejahtera" : newRole === UserRole.ADMIN ? "Enterprise Administrator" : INITIAL_USER.name,
      avatarUrl: newRole === UserRole.SELLER 
        ? "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=150" 
        : newRole === UserRole.ADMIN 
        ? "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=150" 
        : INITIAL_USER.avatarUrl
    }));
    handleAddAuditLog("ROLE_SWITCH", `User switched role profile to: ${newRole}`);
  };

  // 6. Shopping Cart Operations
  const handleAddToCart = (product: Product, variation: string, qty: number) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedVariation === variation
      );
      if (existingIdx > -1) {
        const copy = [...prev];
        copy[existingIdx].quantity += qty;
        return copy;
      }
      return [...prev, { product, selectedVariation: variation, quantity: qty }];
    });
    handleAddAuditLog("ADD_TO_CART", `Added ${qty}x ${product.name} (${variation}) to shopping cart.`);
  };

  const handleUpdateCartQty = (productId: string, variation: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedVariation === variation
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string, variation: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedVariation === variation))
    );
    handleAddAuditLog("REMOVE_CART_ITEM", `Removed product ID ${productId} (${variation}) from cart.`);
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // 7. Wishlist / Favorites Toggle
  const handleToggleWishlist = (product: Product) => {
    setWishlistedIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        handleAddAuditLog("WISHLIST_REMOVE", `Removed ${product.name} from buyer favorites.`);
        return prev.filter((id) => id !== product.id);
      }
      handleAddAuditLog("WISHLIST_ADD", `Added ${product.name} to buyer favorites.`);
      return [...prev, product.id];
    });
  };

  // 8. Order Placement & State Handlers
  const handlePlaceOrder = (newOrder: Order) => {
    // 1. Append order item to ledger
    setOrders((prev) => [newOrder, ...prev]);

    // 2. Reduce products stock limits
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const purchasedItem = newOrder.items.find((item) => item.product.id === p.id);
        if (purchasedItem) {
          return { ...p, stock: Math.max(0, p.stock - purchasedItem.quantity) };
        }
        return p;
      })
    );

    // 3. Award loyalty coins & points to buyer
    setCurrentUser((prevUser) => ({
      ...prevUser,
      points: prevUser.points + Math.floor(newOrder.finalAmount / 10000), // 1 point per 10k IDR
      coins: prevUser.coins + 50 // flat 50 bonus coins
    }));
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus, trackingNo?: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          const updated = { ...o, status, shippingTrackingNumber: trackingNo || o.shippingTrackingNumber };
          
          // If complete, trigger store wallet addition
          if (status === OrderStatus.COMPLETED) {
            handleAddAuditLog("ORDER_COMPLETED", `Order ${orderId} finalized. Funds released to merchant.`);
          }
          return updated;
        }
        return o;
      })
    );
  };

  // 9. Seller Catalog Mutation handlers
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    handleAddAuditLog("ADD_PRODUCT", `Seller created new listing: "${newProduct.name}" under category "${newProduct.category}".`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    handleAddAuditLog("DELETE_PRODUCT", `Seller deleted catalog listing ID: ${id}`);
  };

  // 10. Store Verification & Admin approvals
  const handleVerifyStore = (storeId: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === storeId ? { ...s, isVerified: true } : s))
    );
  };

  // 11. Article publication mutations (CMS)
  const handleAddArticle = (art: Article) => {
    setArticles((prev) => [art, ...prev]);
  };

  const handleDeleteArticle = (id: string) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  };

  // 12. User list representation inside admin panel
  const [usersList, setUsersList] = useState<User[]>([
    currentUser,
    {
      id: "usr-seller-demo",
      name: "Budi Santoso",
      email: "budi.seller@fastech.id",
      role: UserRole.SELLER,
      avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      balance: 1450000,
      points: 200,
      coins: 40
    },
    {
      id: "usr-buyer-2",
      name: "Siti Rahma",
      email: "siti.rahma@gmail.com",
      role: UserRole.BUYER,
      avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      balance: 450000,
      points: 800,
      coins: 120
    }
  ]);

  const handleUpdateUserRole = (userId: string, role: UserRole) => {
    setUsersList((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
    if (userId === currentUser.id) {
      handleSwitchRole(role);
    }
  };

  // 13. Financial wallet withdrawals from seller Center
  const handleWithdrawStoreBalance = (amount: number) => {
    setCurrentUser((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - amount)
    }));
    handleAddAuditLog("WALLET_WITHDRAW", `Seller withdrew Rp${amount.toLocaleString("id-ID")} from balance.`);
  };

  // 14. Digital service purchase handler
  const handlePurchaseService = (service: any, specDetails: string) => {
    setCurrentUser((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - service.price)
    }));
    // Award loyalty coins & points for purchasing digital services too!
    setCurrentUser((prev) => ({
      ...prev,
      points: prev.points + Math.floor(service.price / 10000),
      coins: prev.coins + 100
    }));
  };

  // 15. Affiliate commission withdrawal/addition handler
  const handleAddCommission = (amount: number) => {
    setCurrentUser((prev) => ({
      ...prev,
      balance: prev.balance + amount
    }));
  };

  const wishlistedProducts = products.filter((p) => wishlistedIds.includes(p.id));

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Header Navbar */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSwitchRole}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={wishlistedIds.length}
        onNavigateToView={(view) => {
          setCurrentView(view);
          setSelectedProduct(null);
        }}
        onSearch={(q) => {
          setSearchQuery(q);
          setCurrentView("catalog");
        }}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentView("catalog");
        }}
        currentView={currentView}
      />

      {/* Main Container Router Pane */}
      <div className="flex-1">
        {currentView === "home" && (
          <LandingPage
            products={products}
            vouchers={vouchers}
            articles={articles}
            onAddToCart={(p, v) => handleAddToCart(p, v, 1)}
            onAddToWishlist={handleToggleWishlist}
            wishlistIds={wishlistedIds}
            onViewProduct={(p) => {
              setSelectedProduct(p);
              setCurrentView("product-detail");
            }}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setCurrentView("catalog");
            }}
            onNavigateToView={setCurrentView}
          />
        )}

        {currentView === "catalog" && (
          <CatalogPage
            products={products}
            onSelectProduct={(p) => {
              setSelectedProduct(p);
              setCurrentView("product-detail");
            }}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleToggleWishlist}
            wishlistedIds={wishlistedIds}
            initialSearchQuery={searchQuery}
            initialCategory={selectedCategory}
          />
        )}

        {currentView === "product-detail" && selectedProduct && (
          <ProductDetail
            product={selectedProduct}
            onBack={() => {
              setCurrentView("catalog");
            }}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleToggleWishlist}
            isWishlisted={wishlistedIds.includes(selectedProduct.id)}
            onOpenChat={(p) => {
              setChatProduct(p);
              setChatOpen(true);
            }}
            buyerName={currentUser.name}
          />
        )}

        {currentView === "cart" && (
          <CartPage
            cartItems={cartItems}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onNavigateToView={setCurrentView}
            onInitiateCheckout={(voucher) => {
              setCheckoutVoucher(voucher);
              setCurrentView("checkout");
            }}
          />
        )}

        {currentView === "checkout" && (
          <CheckoutPage
            cartItems={cartItems}
            appliedVoucher={checkoutVoucher}
            currentUser={currentUser}
            onPlaceOrder={handlePlaceOrder}
            onClearCart={handleClearCart}
            onNavigateToView={setCurrentView}
            onAddAuditLog={handleAddAuditLog}
            onUpdateUserBalance={(bal) => {
              setCurrentUser((prev) => ({ ...prev, balance: bal }));
            }}
          />
        )}

        {currentView === "seller-dashboard" && (
          <SellerDashboard
            products={products}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            orders={orders}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            storeName={currentUser.name}
            storeBalance={currentUser.balance}
            onWithdrawBalance={handleWithdrawStoreBalance}
            onAddAuditLog={handleAddAuditLog}
          />
        )}

        {currentView === "admin-dashboard" && (
          <AdminDashboard
            stores={stores}
            onVerifyStore={handleVerifyStore}
            products={products}
            auditLogs={auditLogs}
            onAddAuditLog={handleAddAuditLog}
            articles={articles}
            onAddArticle={handleAddArticle}
            onDeleteArticle={handleDeleteArticle}
            usersList={usersList}
            onUpdateUserRole={handleUpdateUserRole}
          />
        )}

        {currentView === "service-marketplace" && (
          <ServiceMarketplace
            currentUser={currentUser}
            onPurchaseService={handlePurchaseService}
            onAddAuditLog={handleAddAuditLog}
          />
        )}

        {currentView === "loyalty-affiliate" && (
          <LoyaltyAffiliate
            currentUser={currentUser}
            products={products}
            onAddCommission={handleAddCommission}
            onAddAuditLog={handleAddAuditLog}
          />
        )}

        {currentView === "blog" && (
          <BlogPage articles={articles} />
        )}

        {currentView === "about" && (
          <AboutPage />
        )}

        {currentView === "vouchers" && (
          <PromoPage
            onClaimVoucher={(code) => {
              // claim visual confirmation
            }}
          />
        )}

        {currentView === "wishlist" && (
          <WishlistPage
            wishlistedProducts={wishlistedProducts}
            onRemoveFromWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onNavigateToView={setCurrentView}
          />
        )}
      </div>

      {/* Slide Drawer for live Gemini Merchant Chat Conversations */}
      <ChatDrawer
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        activeProduct={chatProduct}
        buyerName={currentUser.name}
      />

      {/* Sticky footer */}
      <Footer 
        onNavigateToView={(view) => {
          setCurrentView(view);
          setSelectedProduct(null);
        }}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setCurrentView("catalog");
        }}
      />

    </div>
  );
}

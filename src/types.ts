export enum UserRole {
  BUYER = "buyer",
  SELLER = "seller",
  ADMIN = "admin",
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  balance: number;
  points: number;
  coins: number;
}

export interface SellerStore {
  id: string;
  name: string;
  logoUrl: string;
  coverUrl: string;
  isVerified: boolean;
  rating: number;
  followers: number;
  address: string;
  operationalHours: string;
  about: string;
}

export interface Product {
  id: string;
  name: string;
  storeId: string;
  storeName: string;
  category: string;
  imageUrl: string;
  galleryUrls: string[];
  videoUrl?: string;
  rating: number;
  salesCount: number;
  originalPrice: number;
  discountPercent: number;
  discountedPrice: number;
  stock: number;
  variations: string[];
  description: string;
  specifications: Record<string, string>;
  weight: number; // in grams
  isFreeShipping: boolean;
  isOfficial: boolean;
  isUmkm: boolean;
  keywords: string[];
}

export interface Review {
  id: string;
  buyerName: string;
  buyerAvatar: string;
  rating: number;
  date: string;
  comment: string;
  productVariation: string;
  likes: number;
}

export interface Question {
  id: string;
  buyerName: string;
  question: string;
  date: string;
  answer?: string;
  answerDate?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariation: string;
}

export interface Voucher {
  code: string;
  discountValue: number;
  type: "fixed" | "percent" | "free_shipping";
  minPurchase: number;
  description: string;
  isMarketplace: boolean; // marketplace vs store specific
  storeId?: string;
}

export enum OrderStatus {
  UNPAID = "Belum Bayar",
  PROCESSING = "Diproses",
  SHIPPED = "Dikirim",
  COMPLETED = "Selesai",
  REFUNDED = "Refund",
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  items: CartItem[];
  totalAmount: number;
  discountAmount: number;
  shippingFee: number;
  finalAmount: number;
  paymentMethod: string;
  shippingCarrier: string;
  shippingTrackingNumber?: string;
  status: OrderStatus;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: "Tips UMKM" | "Digital Marketing" | "Bisnis" | "Inspirasi" | "Teknologi";
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  date: string;
  readTime: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  text: string;
  timestamp: string;
  productId?: string;
}

export interface AuditLog {
  id: string;
  userEmail: string;
  action: string;
  details: string;
  timestamp: string;
}

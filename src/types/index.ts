export type CategoryType = 
  | 'Barchasi'
  | 'Elektronika'
  | 'Telefonlar'
  | 'Kompyuterlar'
  | 'Kiyim-kechak'
  | 'Aksessuarlar'
  | 'Uy jihozlari'
  | 'Sport mahsulotlari'
  | 'Kitoblar';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  price: number; // in UZS
  originalPrice?: number;
  discountPercent?: number;
  rating: number; // 1.0 - 5.0
  reviewCount: number;
  image: string;
  images?: string[];
  description: string;
  features: string[];
  specs: Record<string, string>;
  stock: number;
  isPopular?: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'Kutilmoqda' | 'Tayyorlanmoqda' | 'Yetkazilmoqda' | 'Yetkazib berildi' | 'Bekor qilindi';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  note?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: 'Naqd pul' | 'Payme' | 'Click' | 'Uzum Bank';
  status: OrderStatus;
  createdAt: string;
}

export interface User {
  id: string;
  username?: string;
  name: string;
  email?: string;
  role: 'customer' | 'admin';
  phone?: string;
  address?: string;
  avatar?: string;
  hasRecoveryQuestions?: boolean;
  createdAt?: string;
}

export type AuthPageMode =
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'profile';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  recommendedProducts?: Product[];
  comparisonProducts?: Product[];
  intent?: 'recommendation' | 'comparison' | 'budget' | 'info' | 'general';
  source?: string;
}

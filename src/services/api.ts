import { Product, Order, OrderStatus, User } from '../types';
import { initialProducts } from '../data/products';
import { searchCatalog } from '../utils/catalogSearch';

const getBaseUrl = () => {
  if (typeof window !== 'undefined' && window.location.protocol === 'file:') {
    return 'http://localhost:5000/api';
  }
  return '/api';
};
const BASE_URL = getBaseUrl();

export class ApiError extends Error {
  status: number;
  retryAfterSeconds?: number;

  constructor(message: string, status: number, data?: Record<string, any>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.retryAfterSeconds = data?.retryAfterSeconds;
  }
}

async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(
      data?.error || data?.message || 'Server bilan bog‘lanishda xatolik yuz berdi',
      res.status,
      data
    );
  }
  return data as T;
}

export const api = {
  // ================= AUTHENTICATION API =================
  async register(payload: {
    fullName: string;
    username: string;
    password: string;
    confirmPassword: string;
    favoriteColor: string;
    favoriteFood: string;
    favoriteDrink: string;
    rememberMe?: boolean;
  }): Promise<{
    success: boolean;
    message: string;
    user: User;
  }> {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async login(payload: {
    username: string;
    password: string;
    rememberMe: boolean;
  }): Promise<{ success: boolean; message: string; user: User }> {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async recoverPassword(payload: {
    username: string;
    favoriteColor: string;
    favoriteFood: string;
    favoriteDrink: string;
  }): Promise<{
    success: boolean;
    username: string;
    password: string;
    message: string;
  }> {
    return apiRequest('/auth/recover-password', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async getCurrentUser(): Promise<{ authenticated: boolean; user: User | null }> {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      credentials: 'include'
    });
    if (res.status === 401) {
      return { authenticated: false, user: null };
    }
    const data = await res.json().catch(() => ({ authenticated: false, user: null }));
    return data;
  },

  async updateProfile(payload: {
    name: string;
    phone?: string;
    address?: string;
  }): Promise<{ success: boolean; message: string; user: User }> {
    return apiRequest('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    favoriteColor: string;
    favoriteFood: string;
    favoriteDrink: string;
  }): Promise<{ success: boolean; message: string }> {
    return apiRequest('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async logout(): Promise<{ success: boolean }> {
    return apiRequest('/auth/logout', {
      method: 'POST'
    });
  },

  // ================= HIDDEN ADMIN PANEL API =================
  async checkAdminSession(): Promise<{ isAdmin: boolean }> {
    try {
      const res = await fetch(`${BASE_URL}/admin/me`, { credentials: 'include' });
      if (!res.ok) return { isAdmin: false };
      return await res.json();
    } catch {
      return { isAdmin: false };
    }
  },

  async adminLogin(password: string): Promise<{ success: boolean; isAdmin: boolean; message: string }> {
    return apiRequest('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password })
    });
  },

  async adminChangePassword(payload: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }): Promise<{ success: boolean; message: string }> {
    return apiRequest('/admin/change-password', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  async adminLogout(): Promise<{ success: boolean }> {
    return apiRequest('/admin/logout', {
      method: 'POST'
    });
  },

  // ================= PRODUCTS =================
  async getProducts(params?: { category?: string; search?: string; sort?: string }): Promise<Product[]> {
    try {
      const query = new URLSearchParams();
      if (params?.category && params.category !== 'Barchasi') query.append('category', params.category);
      if (params?.search) query.append('search', params.search);
      if (params?.sort) query.append('sort', params.sort);

      const res = await fetch(`${BASE_URL}/products?${query.toString()}`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch products');
      return await res.json();
    } catch (e) {
      console.warn('API error, using local products cache:', e);
      let list = [...initialProducts];
      if (params?.category && params.category !== 'Barchasi') {
        list = list.filter(p => p.category.toLowerCase() === params.category!.toLowerCase());
      }
      if (params?.search) {
        const q = params.search.toLowerCase().trim();
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      if (params?.sort === 'price_asc') list.sort((a, b) => a.price - b.price);
      if (params?.sort === 'price_desc') list.sort((a, b) => b.price - a.price);
      if (params?.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
      return list;
    }
  },

  async getProductById(id: string): Promise<Product | null> {
    try {
      const res = await fetch(`${BASE_URL}/products/${id}`, { credentials: 'include' });
      if (!res.ok) throw new Error('Product not found');
      return await res.json();
    } catch {
      return initialProducts.find(p => p.id === id) || null;
    }
  },

  async createProduct(product: Partial<Product>): Promise<Product & { aiCheck?: any }> {
    return apiRequest('/products', {
      method: 'POST',
      body: JSON.stringify(product)
    });
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product & { aiCheck?: any }> {
    return apiRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  },

  async deleteProduct(id: string): Promise<boolean> {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      credentials: 'include'
    });
    return res.ok;
  },

  // ================= ORDERS =================
  async getOrders(): Promise<Order[]> {
    try {
      const res = await fetch(`${BASE_URL}/orders`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch orders');
      return await res.json();
    } catch {
      return [];
    }
  },

  async createOrder(orderData: Partial<Order>): Promise<Order> {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  },

  async updateOrderStatus(id: string, status: OrderStatus): Promise<boolean> {
    const res = await fetch(`${BASE_URL}/orders/${id}/status`, {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return res.ok;
  },

  // Admin stats
  async getStats(): Promise<any> {
    try {
      const res = await fetch(`${BASE_URL}/stats`, { credentials: 'include' });
      if (!res.ok) throw new Error('Failed to fetch stats');
      return await res.json();
    } catch {
      return null;
    }
  },

  // AI Single Product Check
  async checkProductWithAI(product: Partial<Product>): Promise<{
    productId?: string;
    productName: string;
    category: string;
    score: number;
    status: 'approved' | 'warning' | 'critical';
    statusLabel: string;
    checks: { field: string; ok: boolean; message: string }[];
    suggestions: string[];
    summary: string;
  }> {
    return apiRequest('/ai/check-product', {
      method: 'POST',
      body: JSON.stringify({ product })
    });
  },

  // AI Product Inspection
  async inspectProducts(): Promise<{
    summary: {
      total: number;
      healthyCount: number;
      newAddedCount: number;
      warningCount: number;
      outOfStockCount: number;
      lowStockCount: number;
    };
    aiSummary: string;
    recommendedProducts: Product[];
    source?: string;
  }> {
    return apiRequest('/ai/inspect-products');
  },

  // AI Chat
  async sendAIChatMessage(message: string, history?: any[]): Promise<{ reply: string; recommendedProducts?: Product[]; source?: string }> {
    try {
      const res = await fetch(`${BASE_URL}/ai/chat`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history })
      });
      if (!res.ok) throw new Error('AI service error');
      return await res.json();
    } catch {
      const matched = searchCatalog(message, initialProducts);
      const isContact = /\b(aloqa|bog['`‘]lanish|telefon\s*raqam|nomer|admin\s*raqam|pochta|email)\b/i.test(message);

      let reply = `Sizning so‘rovingiz («${message}») bo‘yicha katalogimizdagi quyidagi variantlarni tavsiya qilaman:`;
      if (isContact) {
        reply = `Biz bilan bog‘lanish va yordam markazi:\n📞 Telefon: +998 70 038 08 15\n✉️ Email: b18193821@gmail.com\n⏰ 24/7 xizmatdamiz!`;
      } else if (matched.length > 0) {
        reply = `Siz qidirgan tovarlar bo‘yicha do‘konimizdagi eng mos va sifatli variantlarni topdim:`;
      }
      return {
        reply,
        recommendedProducts: isContact ? [] : (matched.length > 0 ? matched : initialProducts.filter(p => p.isPopular).slice(0, 3))
      };
    }
  }
};

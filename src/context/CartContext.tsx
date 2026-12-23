import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '../types';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  discount: number;
  grandTotal: number;
  promoCode: string;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('auramarket_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [flatDiscount, setFlatDiscount] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('auramarket_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, quantity: number = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setDiscountPercent(0);
    setFlatDiscount(0);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  
  // Delivery fee: Free if subtotal > 1 000 000 UZS or cart is empty
  const deliveryFee = items.length === 0 ? 0 : subtotal >= 1000000 ? 0 : 35000;

  // Calculate discount
  let calculatedDiscount = 0;
  if (discountPercent > 0) {
    calculatedDiscount += Math.round((subtotal * discountPercent) / 100);
  }
  if (flatDiscount > 0) {
    calculatedDiscount += flatDiscount;
  }
  if (calculatedDiscount > subtotal) {
    calculatedDiscount = subtotal;
  }

  const grandTotal = Math.max(0, subtotal + deliveryFee - calculatedDiscount);

  const applyPromoCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (clean === 'AI2025' || clean === 'AURA10') {
      setPromoCode(clean);
      setDiscountPercent(10);
      setFlatDiscount(0);
      return { success: true, message: '«AI2025» promokodi faollashdi: 10% chegirma taqdim etildi!' };
    } else if (clean === 'START' || clean === 'XUSH_KELIBSIZ') {
      setPromoCode(clean);
      setDiscountPercent(0);
      setFlatDiscount(50000);
      return { success: true, message: '«START» promokodi: 50 000 so‘m chegirma qo‘llandi!' };
    } else {
      return { success: false, message: 'Yaroqsiz promokod! Iltimos, tekshirib qayta kiriting.' };
    }
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        deliveryFee,
        discount: calculatedDiscount,
        grandTotal,
        promoCode,
        applyPromoCode,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

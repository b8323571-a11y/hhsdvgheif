import React, { useState } from 'react';
import { X } from 'lucide-react';
import { AuthPageMode, Order, Product } from '../types';
import { AuthPages } from './AuthPages';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  allProducts: Product[];
  onOpenProductDetails: (product: Product) => void;
  openAdminModal: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  orders,
  allProducts,
  onOpenProductDetails,
  openAdminModal
}) => {
  const [mode, setMode] = useState<AuthPageMode>('login');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md p-3 sm:p-6 animate-fade-in">
      <div className="relative max-w-5xl mx-auto">
        <button
          onClick={onClose}
          aria-label="Yopish"
          className="fixed top-4 right-4 z-50 p-2.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white shadow-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <AuthPages
          mode={mode}
          onNavigate={(next) => {
            if (!next) {
              onClose();
            } else {
              setMode(next);
            }
          }}
          orders={orders}
          allProducts={allProducts}
          onOpenProductDetails={onOpenProductDetails}
          openAdminModal={() => {
            onClose();
            openAdminModal();
          }}
        />
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { Home, Search, ShoppingBag, Heart, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface MobileBottomNavProps {
  onHomeClick: () => void;
  onSearchClick: () => void;
  onCartClick: () => void;
  onWishlistClick: () => void;
  onProfileClick: () => void;
  activeTab?: string;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  onHomeClick, onSearchClick, onCartClick, onWishlistClick, onProfileClick, activeTab = 'home'
}) => {
  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setVisible(current < lastScroll || current < 100);
      setLastScroll(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  const tabs = [
    { id: 'home', label: 'Asosiy', icon: Home, action: onHomeClick, badge: 0 },
    { id: 'search', label: 'Qidiruv', icon: Search, action: onSearchClick, badge: 0 },
    { id: 'cart', label: 'Savat', icon: ShoppingBag, action: onCartClick, badge: totalItems },
    { id: 'wishlist', label: 'Sevimli', icon: Heart, action: onWishlistClick, badge: wishlistCount },
    { id: 'profile', label: 'Profil', icon: User, action: onProfileClick, badge: 0 },
  ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 z-50 lg:hidden transition-transform duration-300 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="bg-white/90 dark:bg-[#0b0f19]/90 backdrop-blur-xl border-t border-slate-200/80 dark:border-slate-800/80 px-2 py-2 flex items-center justify-around safe-area-pb">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={tab.action}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                isActive
                  ? 'text-[#7000FF] dark:text-purple-400'
                  : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} />
                {tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
                    {tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-bold ${isActive ? 'text-[#7000FF] dark:text-purple-400' : ''}`}>{tab.label}</span>
              {isActive && <div className="absolute -bottom-1 w-5 h-0.5 rounded-full bg-[#7000FF]" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

import React, { useState } from 'react';
import {
  ShoppingBag,
  Search,
  Heart,
  Moon,
  Sun,
  User as UserIcon,
  Sparkles,
  Menu,
  X,
  SlidersHorizontal,
  Snowflake
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/formatters';
import { FestiveGarlandBar } from './NewYearAtmosphere';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (cat: any) => void;
  openAIModal: () => void;
  openAuthModal: (mode?: 'login' | 'register' | 'profile') => void;
  openAdminModal: () => void;
  openWishlistModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  openAIModal,
  openAuthModal,
  openAdminModal,
  openWishlistModal
}) => {
  const { totalItems, subtotal, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/80 dark:bg-[#0b0f19]/80 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
      {/* Top micro announcement bar with New Year festive touch */}
      <div className="bg-gradient-to-r from-emerald-700 via-[#7000FF] to-rose-700 text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-amber-400/25 text-amber-200 border border-amber-300/30 rounded">
              🎄 Yangi Yil 2027
            </span>
            <span>Bayramona chegirmalar va AI shopping yordamchisi bilan xarid qiling!</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline">🎁 1 000 000 so‘mdan yuqori xaridlarga yetkazib berish bepul</span>
            <span className="text-white/60 hidden sm:inline">|</span>
            <a href="tel:+998700380815" className="hover:underline flex items-center gap-1 font-semibold">
              <span>📞 Murojaat: 700380815</span>
            </a>
          </div>
        </div>
      </div>
      <FestiveGarlandBar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setActiveCategory('Barchasi'); setSearchQuery(''); }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform duration-300">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Aura<span className="text-brand-500">Market</span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                    AI
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/25">
                    <Snowflake className="w-2.5 h-2.5" /> 2027
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Yangi Yil Shukuhi • Aqlli Bozor</p>
              </div>
            </button>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-xl mx-4">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="30+ mahsulotlar ichidan qidiring (masalan: iPhone, noutbuk, kitob)..."
                className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/40 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 transition-all duration-200"
              />
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* AI Assistant Quick Button */}
            <button
              onClick={openAIModal}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600/10 to-brand-600/10 hover:from-purple-600/20 hover:to-brand-600/20 border border-purple-500/30 text-purple-600 dark:text-purple-300 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-purple-500 animate-pulse" />
              <span className="hidden sm:inline">AI Maslahatchi</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
            </button>

            {/* Dark / Light Mode Switcher */}
            <button
              onClick={toggleTheme}
              aria-label="Rejimni o‘zgartirish"
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600 transition-transform hover:-rotate-12" />
              )}
            </button>

            {/* Wishlist Button */}
            <button
              onClick={openWishlistModal}
              aria-label="Sevimlilar"
              className="relative p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-scale">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* User Profile / Auth Button */}
            {user ? (
              <button
                onClick={() => openAuthModal('profile')}
                className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                title={user.name}
              >
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-lg object-cover border border-brand-500/40" />
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500">
                    <UserIcon className="w-4 h-4" />
                  </div>
                )}
                <span className="text-xs font-bold">{user.name.split(' ')[0]}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openAuthModal('login')}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/60 border border-brand-500/30 shadow-sm"
                  title="Kirish"
                >
                  <div className="w-6 h-6 rounded-lg bg-brand-500/10 flex items-center justify-center text-brand-500">
                    <UserIcon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold">Kirish</span>
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="hidden md:inline-flex items-center px-3 py-2 rounded-xl text-xs font-bold bg-[#7000FF] hover:bg-[#5f00da] text-white shadow-sm shadow-[#7000FF]/25 transition-all"
                >
                  Ro‘yxatdan o‘tish
                </button>
              </div>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition-all duration-200 shadow-md shadow-brand-500/25 active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2.5 w-4 h-4 bg-amber-400 text-slate-900 rounded-full text-[9px] font-extrabold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline">{formatPrice(subtotal)}</span>
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden pb-4">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mahsulotlarni qidiring..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-4 space-y-3">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => { setActiveCategory('Barchasi'); setMobileMenuOpen(false); }}
              className={`px-3 py-2 text-left rounded-lg text-sm font-medium ${activeCategory === 'Barchasi' ? 'bg-brand-500 text-white' : 'text-slate-700 dark:text-slate-200'
                }`}
            >
              Barcha mahsulotlar
            </button>
            <button
              onClick={() => { openAIModal(); setMobileMenuOpen(false); }}
              className="flex items-center gap-2 px-3 py-2 text-left rounded-lg text-sm font-medium text-purple-600 dark:text-purple-400 bg-purple-500/10"
            >
              <Sparkles className="w-4 h-4" /> AI Shopping Yordamchi
            </button>
            {user ? (
              <button
                onClick={() => { openAuthModal('profile'); setMobileMenuOpen(false); }}
                className="flex items-center gap-2 px-3 py-2 text-left rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                <UserIcon className="w-4 h-4" /> Foydalanuvchi profili
              </button>
            ) : (
              <>
                <button
                  onClick={() => { openAuthModal('login'); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 text-left rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  <UserIcon className="w-4 h-4" /> Tizimga kirish
                </button>
                <button
                  onClick={() => { openAuthModal('register'); setMobileMenuOpen(false); }}
                  className="flex items-center gap-2 px-3 py-2 text-left rounded-lg text-sm font-medium text-[#7000FF] dark:text-purple-400 bg-[#7000FF]/10"
                >
                  <UserIcon className="w-4 h-4" /> Ro‘yxatdan o‘tish
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

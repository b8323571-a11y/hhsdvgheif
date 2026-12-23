import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, 
  ArrowUpDown, 
  Filter, 
  Flame, 
  Percent, 
  X, 
  Check, 
  SlidersHorizontal,
  Bot
} from 'lucide-react';
import { Product, Order, CategoryType, AuthPageMode } from './types';
import { initialProducts } from './data/products';
import { api } from './services/api';
import { useCart } from './context/CartContext';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { CategoryBar } from './components/CategoryBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { AuthPages } from './components/AuthPages';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { NewYearAtmosphere } from './components/NewYearAtmosphere';

const AUTH_PATHS: Record<AuthPageMode, string> = {
  login: '/login',
  register: '/register',
  'forgot-password': '/forgot-password',
  profile: '/profile'
};

function getAuthModeFromPath(pathname: string): AuthPageMode | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = (Object.entries(AUTH_PATHS) as [AuthPageMode, string][]).find(
    ([, p]) => p === clean
  );
  return entry ? entry[0] : null;
}

export const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('Barchasi');
  const [sortOption, setSortOption] = useState<'popular' | 'price_asc' | 'price_desc' | 'rating' | 'newest'>('popular');
  const [onlyDiscounts, setOnlyDiscounts] = useState(false);
  const [maxPriceFilter, setMaxPriceFilter] = useState<number>(40000000);

  // Modal open & Auth route states
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isAIModalOpen, setIsAIModalOpen] = useState(false);
  const [authPageMode, setAuthPageMode] = useState<AuthPageMode | null>(() =>
    typeof window !== 'undefined' ? getAuthModeFromPath(window.location.pathname) : null
  );
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    return p === '/admin' || p === '/admin-panel' || p === '/boshqaruv';
  });
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  const { isCartOpen, setIsCartOpen } = useCart();
  const { user, isAdmin } = useAuth();

  const navigateAuth = (nextMode: AuthPageMode | null) => {
    setAuthPageMode(nextMode);
    if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
      const targetPath = nextMode ? AUTH_PATHS[nextMode] : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname.replace(/\/+$/, '').toLowerCase();
      setIsAdminModalOpen(p === '/admin' || p === '/admin-panel' || p === '/boshqaruv');
      setAuthPageMode(getAuthModeFromPath(window.location.pathname));
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Load products and orders
  const refreshData = async () => {
    try {
      const [fetchedProducts, fetchedOrders] = await Promise.all([
        api.getProducts(),
        api.getOrders()
      ]);
      if (fetchedProducts && fetchedProducts.length > 0) {
        setProducts(fetchedProducts);
      }
      if (fetchedOrders) {
        setOrders(fetchedOrders);
      }
    } catch (e) {
      console.warn('Error loading remote data, using local initial data:', e);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filtered & Sorted products list
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory !== 'Barchasi' && product.category !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = product.name.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        const matchTag = product.tags?.some(t => t.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchCat && !matchTag) return false;
      }
      // Discount filter
      if (onlyDiscounts && (!product.discountPercent || product.discountPercent <= 0)) {
        return false;
      }
      // Max price filter
      if (product.price > maxPriceFilter) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortOption === 'price_asc') return a.price - b.price;
      if (sortOption === 'price_desc') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, onlyDiscounts, maxPriceFilter, sortOption]);

  // Featured and deal products
  const featuredProduct = products.find(p => p.id === 'prod-el-1') || products[0];
  const dealProducts = products.filter(p => (p.discountPercent || 0) >= 15).slice(0, 4);
  const popularProducts = products.filter(p => p.isPopular).slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <NewYearAtmosphere />
      
      {/* 1. Header Navigation */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={(q) => {
          setSearchQuery(q);
          if (authPageMode) navigateAuth(null);
        }}
        activeCategory={selectedCategory}
        setActiveCategory={(cat) => {
          setSelectedCategory(cat);
          if (authPageMode) navigateAuth(null);
        }}
        openAIModal={() => setIsAIModalOpen(true)}
        openAuthModal={(requestedMode) => {
          if (user) {
            navigateAuth('profile');
          } else {
            navigateAuth(requestedMode && requestedMode !== 'profile' ? requestedMode : 'login');
          }
        }}
        openAdminModal={() => {
          if (isAdmin) setIsAdminModalOpen(true);
          else navigateAuth('login');
        }}
        openWishlistModal={() => navigateAuth(user ? 'profile' : 'login')}
      />

      <main className="flex-1">
        {authPageMode ? (
          <AuthPages
            mode={authPageMode}
            onNavigate={navigateAuth}
            orders={orders}
            allProducts={products}
            onOpenProductDetails={(p) => setSelectedProduct(p)}
            openAdminModal={() => {
              if (isAdmin) setIsAdminModalOpen(true);
            }}
          />
        ) : (
        <>
        
        {/* 2. Hero Section */}
        <HeroBanner
          onExploreClick={() => {
            const el = document.getElementById('catalog-section');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenAIChat={() => setIsAIModalOpen(true)}
          featuredProduct={featuredProduct}
          onViewProduct={(p) => setSelectedProduct(p)}
        />

        {/* 3. Main Catalog Section */}
        <section id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* Category Bar */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Mahsulotlar Katalogi
              </h2>
              <span className="text-xs text-slate-400 font-medium">
                Jami: {products.length} ta mahsulot
              </span>
            </div>

            <CategoryBar
              selectedCategory={selectedCategory}
              onSelectCategory={(cat) => setSelectedCategory(cat)}
              categoryCounts={categoryCounts}
            />
          </div>

          {/* Filter, Search & Sorting Bar */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#111625] border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
            
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Discount Filter Toggle */}
              <button
                onClick={() => setOnlyDiscounts(!onlyDiscounts)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all border ${
                  onlyDiscounts
                    ? 'bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/25'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                }`}
              >
                <Percent className="w-3.5 h-3.5" />
                <span>Chegirmalar</span>
              </button>

              {/* Reset Filters button if any active */}
              {(selectedCategory !== 'Barchasi' || searchQuery || onlyDiscounts) && (
                <button
                  onClick={() => {
                    setSelectedCategory('Barchasi');
                    setSearchQuery('');
                    setOnlyDiscounts(false);
                  }}
                  className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Filtrni tozalash</span>
                </button>
              )}
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2 ml-auto">
              <ArrowUpDown className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="py-2 px-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
              >
                <option value="popular">Tavsiya etilgan (Ommabop)</option>
                <option value="price_asc">Arzonidan qimmatiga ↑</option>
                <option value="price_desc">Qimmatidan arzoniga ↓</option>
                <option value="rating">Eng yuqori reyting ⭐</option>
                <option value="newest">Eng yangilari</option>
              </select>
            </div>
          </div>

          {/* Active Search / Category Indicator */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Topildi: <b className="text-slate-900 dark:text-white font-black">{filteredProducts.length}</b> ta mahsulot
              {selectedCategory !== 'Barchasi' && ` • «${selectedCategory}» bo‘limida`}
              {searchQuery && ` • «${searchQuery}» so‘rovi bo‘yicha`}
            </span>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Hech qanday mahsulot topilmadi
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Kiritilgan so‘rov yoki filtrlarga mos tovar mavjud emas. Filtrlarni tozalab ko‘ring yoki AI maslahatchidan so‘rang.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('Barchasi');
                  setSearchQuery('');
                  setOnlyDiscounts(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-md"
              >
                Barcha mahsulotlarni ko‘rish
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetails={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}

          {/* 4. AI Shopping Assistant Spotlight Banner */}
          <div className="relative overflow-hidden p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-emerald-950 via-indigo-950 to-purple-950 border border-amber-400/30 text-white shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-extrabold backdrop-blur-md">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>🎄 Yangi Yil AI Shopper 2.0</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                Yaqinlaringizga Yangi Yil sovg‘asini tanlashda ikkilanyapsizmi?
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Bizning sun’iy intellekt shopping assistentimiz sizning talablaringiz, budjetingiz va bayramona istaklaringizni tushunib, do‘kondagi eng maqbul mahsulotni soniyalar ichida tanlab beradi!
              </p>
              <button
                onClick={() => setIsAIModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-purple-500 hover:from-brand-400 hover:to-purple-400 text-white font-extrabold text-sm shadow-xl shadow-brand-500/30 active:scale-95 transition-all inline-flex items-center gap-2"
              >
                <Bot className="w-5 h-5" />
                <span>AI Maslahatchi bilan suhbatlashish</span>
              </button>
            </div>
          </div>

          {/* 5. Special Discounts Showcase */}
          {dealProducts.length > 0 && (
            <div className="space-y-4 pt-6">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-rose-500 animate-bounce" />
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Maxsus Qaynoq Chegirmalar
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {dealProducts.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpenDetails={(prod) => setSelectedProduct(prod)}
                  />
                ))}
              </div>
            </div>
          )}

        </section>
        </>
        )}

      </main>

      {/* Floating AI Assistant Trigger Pill */}
      <button
        onClick={() => setIsAIModalOpen(true)}
        aria-label="AI Yordamchi"
        className="fixed bottom-6 right-6 z-40 p-4 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white shadow-2xl shadow-brand-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 group"
      >
        <div className="relative">
          <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-indigo-600"></span>
        </div>
        <span className="text-xs sm:text-sm font-extrabold hidden md:inline">
          AI Yordamchi
        </span>
      </button>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenCheckout={() => setIsCheckoutModalOpen(true)}
        allProducts={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutModalOpen(true)}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        onOrderSuccess={() => refreshData()}
      />

      <AIAssistantModal
        isOpen={isAIModalOpen}
        onClose={() => setIsAIModalOpen(false)}
        onOpenProductDetails={(p) => setSelectedProduct(p)}
      />

      <AdminDashboard
        isOpen={isAdminModalOpen}
        onClose={() => {
          setIsAdminModalOpen(false);
          if (typeof window !== 'undefined' && ['/admin', '/admin-panel', '/boshqaruv'].includes(window.location.pathname.replace(/\/+$/, '').toLowerCase())) {
            window.history.pushState({}, '', '/');
          }
        }}
        products={products}
        orders={orders}
        onRefreshData={() => refreshData()}
      />

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('catalog-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        openAIModal={() => setIsAIModalOpen(true)}
        onSecretAdminTrigger={() => setIsAdminModalOpen(true)}
      />

    </div>
  );
};

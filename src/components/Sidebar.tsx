import React from 'react';
import { 
  Home, 
  Grid, 
  Tag, 
  Heart, 
  ShoppingBag, 
  User, 
  Crown, 
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Phone,
  Mail
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openAIModal: () => void;
  openAuthModal: () => void;
  openAdminModal: () => void;
  scrollToSection: (id: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  openAIModal,
  openAuthModal,
  openAdminModal,
  scrollToSection
}) => {
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAdmin } = useAuth();

  const navItems = [
    { id: 'home', label: 'Bosh sahifa', icon: Home, action: () => { setActiveTab('home'); scrollToSection('hero-section'); } },
    { id: 'categories', label: 'Kategoriyalar', icon: Grid, action: () => { setActiveTab('categories'); scrollToSection('categories-section'); } },
    { id: 'deals', label: 'Aksiya', icon: Tag, action: () => { setActiveTab('deals'); scrollToSection('deals-section'); } },
    { id: 'wishlist', label: 'Sevimlilar', icon: Heart, badge: wishlistCount, action: () => openAuthModal() },
    { id: 'cart', label: 'Savat', icon: ShoppingBag, badge: totalItems, action: () => setIsCartOpen(true) },
    { id: 'profile', label: user ? user.name.split(' ')[0] : 'Profil', icon: User, action: () => openAuthModal() }
  ];

  return (
    <aside className="w-64 shrink-0 hidden lg:flex flex-col justify-between min-h-screen sticky top-0 bg-[#120f24]/90 backdrop-blur-2xl border-r border-purple-500/15 p-5 z-40 select-none">
      
      {/* Top Part: Logo & Navigation */}
      <div className="space-y-8">
        
        {/* Brand Logo matching the uploaded image */}
        <div 
          onClick={() => { setActiveTab('home'); scrollToSection('hero-section'); }}
          className="flex items-center gap-3 cursor-pointer group px-2"
        >
          <div className="relative w-12 h-12 flex items-center justify-center">
            {/* Ambient purple backlight glow */}
            <div className="absolute inset-0 bg-[#7000FF] rounded-2xl blur-lg opacity-60 group-hover:opacity-90 transition-opacity" />
            
            {/* Stylized geometric Triangle / "A" icon */}
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#7000FF] via-[#9333ea] to-[#c084fc] flex items-center justify-center shadow-lg shadow-[#7000FF]/40 border border-purple-300/30">
              <svg 
                viewBox="0 0 24 24" 
                className="w-7 h-7 text-white fill-current filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.4)]"
              >
                <path d="M12 2L2 20h5l2.5-5h5l2.5 5h5L12 2zm0 6l2 4h-4l2-4z" />
              </svg>
            </div>
          </div>

          <div>
            <h1 className="text-xl font-black tracking-tight text-white leading-none">
              Aura
            </h1>
            <span className="text-base font-extrabold text-slate-300 tracking-wider">
              Market
            </span>
          </div>
        </div>

        {/* Vertical Nav Links */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={item.action}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#7000FF] via-[#7c3aed] to-[#6366f1] text-white shadow-lg shadow-[#7000FF]/35 scale-[1.02]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-purple-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-black ${
                    isActive ? 'bg-white text-[#7000FF]' : 'bg-[#7000FF] text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Admin panel link if logged in as admin */}
          {isAdmin && (
            <button
              onClick={openAdminModal}
              className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold text-amber-400 hover:bg-amber-500/10 transition-all cursor-pointer border border-amber-500/25 mt-2"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Admin Panel</span>
            </button>
          )}
        </nav>
      </div>

      {/* Bottom Part: Aura Plus & Contact Support */}
      <div className="space-y-4 pt-4">
        
        {/* "Aura Plus" Promo Card exactly like image */}
        <div className="relative rounded-3xl p-5 overflow-hidden bg-gradient-to-b from-[#241a45] via-[#1a1336] to-[#120d26] border border-[#7000FF]/40 shadow-xl shadow-purple-950/50 group">
          {/* Glowing orb in card */}
          <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#7000FF]/30 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 space-y-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-md shadow-amber-500/30">
              <Crown className="w-5 h-5 fill-current" />
            </div>

            <div>
              <h3 className="text-base font-black text-white">
                Aura Plus
              </h3>
              <p className="text-xs text-slate-300 leading-snug mt-1">
                Premium imkoniyatlar va chegirmalar!
              </p>
            </div>

            <button
              onClick={openAIModal}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#7000FF] to-[#9333ea] hover:from-[#6000db] hover:to-[#7e22ce] text-white font-extrabold text-xs shadow-md shadow-[#7000FF]/30 flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Obuna bo‘lish →</span>
            </button>
          </div>
        </div>

        {/* Support contact snippet */}
        <div className="px-2 text-[11px] text-slate-400 space-y-1">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <a href="tel:+998700380815" className="hover:text-emerald-400 font-semibold transition-colors">
              +998 70 038 08 15 (700380815)
            </a>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Mail className="w-3.5 h-3.5 text-[#a855f7] shrink-0" />
            <a href="mailto:b18193821@gmail.com" className="hover:text-[#c084fc] transition-colors truncate">
              b18193821@gmail.com
            </a>
          </div>
        </div>

      </div>

    </aside>
  );
};

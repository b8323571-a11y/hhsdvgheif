import React from 'react';
import { Search, Bell, User, X, Sparkles, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface HeaderBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  openAuthModal: () => void;
  openAIModal: () => void;
  toggleMobileMenu?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  searchQuery,
  setSearchQuery,
  openAuthModal,
  openAIModal,
  toggleMobileMenu
}) => {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 w-full py-4 px-4 sm:px-8 bg-[#0a0815]/80 backdrop-blur-xl border-b border-purple-500/10 flex items-center justify-between gap-4">
      
      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 lg:hidden">
        {toggleMobileMenu && (
          <button
            onClick={toggleMobileMenu}
            className="p-2.5 rounded-xl bg-white/5 border border-purple-500/20 text-white hover:bg-white/10"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7000FF] to-purple-500 flex items-center justify-center text-white font-black text-sm shadow-md shadow-[#7000FF]/40">
            A
          </div>
          <span className="font-extrabold text-white text-base">Aura Market</span>
        </div>
      </div>

      {/* Center Search Input (matches the sleek pill in uploaded image) */}
      <div className="flex-1 max-w-2xl mx-auto">
        <div className="relative w-full">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <Search className="w-4 h-4" />
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Qidiruv..."
            className="w-full pl-11 pr-10 py-3 rounded-full bg-[#18152e]/90 border border-purple-500/20 focus:border-[#7000FF] focus:ring-4 focus:ring-[#7000FF]/15 text-sm text-white placeholder-slate-400 focus:outline-none transition-all duration-200 shadow-inner"
          />

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Right Icons: Bell & Avatar (matches uploaded image) */}
      <div className="flex items-center gap-3">
        
        {/* AI Quick Button */}
        <button
          onClick={openAIModal}
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#7000FF]/20 to-purple-600/20 border border-purple-500/30 text-purple-300 text-xs font-bold hover:bg-[#7000FF]/30 transition-all cursor-pointer shadow-sm"
          title="AI Maslahatchi"
        >
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>AI Maslahatchi</span>
        </button>

        {/* Notification Bell with red dot */}
        <button
          onClick={() => alert("Bildirishnoma: «AI2025» promokodi orqali barcha mahsulotlarga 10% chegirma beriladi!")}
          className="relative p-2.5 rounded-full bg-[#18152e] hover:bg-[#201c3d] border border-purple-500/20 text-slate-300 hover:text-white transition-all cursor-pointer shadow-md"
          title="Bildirishnomalar"
        >
          <Bell className="w-5 h-5" />
          {/* Notification Dot */}
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-[#18152e] animate-pulse" />
        </button>

        {/* User Profile / Uzum Auth Button */}
        <button
          onClick={openAuthModal}
          className="relative p-1 rounded-full bg-gradient-to-tr from-[#7000FF] via-purple-600 to-indigo-600 p-[2px] shadow-lg shadow-[#7000FF]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title={user ? user.name : "Kirish (Uzum Market SMS)"}
        >
          {user?.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-9 h-9 rounded-full object-cover border border-purple-400/40" 
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-[#1e1738] flex items-center justify-center text-purple-300 font-bold text-xs">
              <User className="w-4 h-4" />
            </div>
          )}
        </button>

      </div>

    </header>
  );
};

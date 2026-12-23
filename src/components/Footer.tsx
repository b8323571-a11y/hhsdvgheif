import React, { useRef } from 'react';
import { ShoppingBag, Heart, ShieldCheck, Sparkles, MapPin, Phone, Mail } from 'lucide-react';
import { CategoryType } from '../types';

interface FooterProps {
  onSelectCategory: (cat: CategoryType) => void;
  openAIModal: () => void;
  onSecretAdminTrigger?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, openAIModal, onSecretAdminTrigger }) => {
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<any>(null);

  const handleSecretTap = () => {
    if (!onSecretAdminTrigger) return;
    tapCountRef.current += 1;
    clearTimeout(tapTimerRef.current);
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onSecretAdminTrigger();
      return;
    }
    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 2500);
  };
  return (
    <footer className="w-full bg-white dark:bg-[#080c14] border-t border-slate-200 dark:border-slate-800/80 pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200/80 dark:border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-slate-900 dark:text-white">
                Aura<span className="text-brand-500">Market</span> AI
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Sun’iy intellekt texnologiyalari bilan jihozlangan aqlli onlayn savdo platformasi. O‘zbekistondagi eng sara mahsulotlar va professional AI shopping maslahatchi.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% Xavfsiz to‘lovlar</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Powered</span>
              </div>
            </div>
          </div>

          {/* Quick Categories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Kategoriyalar
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <li>
                <button onClick={() => onSelectCategory('Telefonlar')} className="hover:text-brand-500 transition-colors">
                  Telefonlar & Smartfonlar
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Kompyuterlar')} className="hover:text-brand-500 transition-colors">
                  Kompyuter & Noutbuklar
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Elektronika')} className="hover:text-brand-500 transition-colors">
                  Elektronika & Audio
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Uy jihozlari')} className="hover:text-brand-500 transition-colors">
                  Uy jihozlari
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('Kitoblar')} className="hover:text-brand-500 transition-colors">
                  Badiiy va biznes kitoblar
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Xizmatlar
            </h4>
            <ul className="space-y-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <li>
                <button onClick={openAIModal} className="hover:text-brand-500 transition-colors flex items-center gap-1 text-purple-500 font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Maslahatchi</span>
                </button>
              </li>
              <li>
                <span className="hover:text-brand-500 transition-colors cursor-pointer">
                  Yetkazib berish xizmati
                </span>
              </li>
              <li>
                <span className="hover:text-brand-500 transition-colors cursor-pointer">
                  Kafolat va qaytarish
                </span>
              </li>
              <li>
                <span className="hover:text-brand-500 transition-colors cursor-pointer">
                  Promokodlar va aksiyalar
                </span>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Murojaat uchun
            </h4>
            <div className="space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <a href="tel:+998700380815" className="hover:text-emerald-400 font-semibold transition-colors">
                  +998 (70) 038-08-15 (700380815)
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-500 shrink-0" />
                <a href="mailto:b18193821@gmail.com" className="hover:text-purple-400 font-semibold transition-colors">
                  b18193821@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p onClick={handleSecretTap} className="select-none">
            © {new Date().getFullYear()} AuraMarket AI. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex items-center gap-2 text-slate-500">
            <span>«Mini Marketplace + AI» kurs ishi uchun maxsus yaratildi</span>
          </div>
        </div>

        {/* Mualliflik huquqi haqida to'liq ma'lumot */}
        <div className="mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-800/50 text-center space-y-3">
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
            © 2026 Barcha huquqlar himoyalangan.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Ushbu veb-saytda joylashtirilgan barcha materiallar, jumladan matnlar, rasmlar, dizaynlar, logotiplar, grafik elementlar, videolar va boshqa kontentlar mualliflik huquqi bilan himoyalangan.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Sayt materiallarini muallif yoki sayt ma'muriyatining yozma ruxsatisiz nusxalash, tarqatish, o'zgartirish, ko'chirish yoki tijorat maqsadida ishlatish taqiqlanadi.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Mualliflik huquqining buzilishi holatlarida amaldagi qonunchilikka muvofiq choralar ko'rilishi mumkin.
          </p>
        </div>
      </div>
    </footer>
  );
};

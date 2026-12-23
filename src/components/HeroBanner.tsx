import React, { useState, useEffect } from 'react';
import { ShoppingCart, Percent, Snowflake, Gift, Sparkles, Clock } from 'lucide-react';
import { Product } from '../types';

interface HeroBannerProps {
  onExploreClick: () => void;
  onOpenAIChat: () => void;
  featuredProduct?: Product;
  onViewProduct?: (product: Product) => void;
}

function getNewYearCountdown() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const target = new Date(nextYear, 0, 1, 0, 0, 0).getTime();
  const diff = Math.max(0, target - now.getTime());

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { nextYear, days, hours, minutes, seconds, isToday: diff === 0 };
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onExploreClick,
  onOpenAIChat
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [countdown, setCountdown] = useState(getNewYearCountdown);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getNewYearCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const slides = [
    {
      badge: `🎄 Yangi Yil Super Aksiyasi ${countdown.nextYear}`,
      titleHighlight: 'Yangi Yil Shukuhi –',
      titleMain: 'Aura Market bilan bayram!',
      subtitle: 'Yaqinlaringiz uchun eng sara sovg‘alar, bayramona chegirmalar va tezkor yetkazib berish!',
      buttonText: 'Bayram sovg‘alarini tanlash →',
      action: onExploreClick
    },
    {
      badge: '✨ AI Sovg‘a Maslahatchisi',
      titleHighlight: 'Sun’iy Intellekt –',
      titleMain: 'Aqlli bayram yordamchisi!',
      subtitle: 'Budjetingizga mos eng zo‘r Yangi Yil sovg‘alari va gadjetlarni soniyada toping!',
      buttonText: 'AI Maslahat →',
      action: onOpenAIChat
    },
    {
      badge: '🚚 Bayramona Yetkazish',
      titleHighlight: 'Butun O‘zbekistonga –',
      titleMain: 'Eshigingizgacha 24 soatda!',
      subtitle: '1 000 000 so‘mdan yuqori barcha xaridlarga bepul yetkazish.',
      buttonText: 'Katalogni ko‘rish →',
      action: onExploreClick
    }
  ];

  const currentSlide = slides[activeSlide];

  return (
    <div id="hero-section" className="relative w-full rounded-[32px] overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1b1240] to-[#0f292e] border border-emerald-400/25 shadow-2xl shadow-purple-950/60 p-6 sm:p-10 my-4 select-none">

      {/* Festive atmospheric auroras (emerald + purple + gold) */}
      <div className="absolute -top-16 right-1/4 w-96 h-96 bg-[#7000FF]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 left-10 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-8 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle twinkling stars */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <Sparkles className="w-5 h-5 text-amber-300/40 absolute top-6 right-12 animate-pulse" />
        <Snowflake className="w-6 h-6 text-sky-300/25 absolute bottom-8 left-1/3 animate-spin [animation-duration:18s]" />
        <Snowflake className="w-4 h-4 text-sky-200/30 absolute top-10 left-1/2 animate-pulse" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        {/* Left Column: Text & CTA */}
        <div className="lg:col-span-7 space-y-5">

          {/* Badge + Live New Year Countdown */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/30 text-amber-200 text-xs font-black shadow-sm">
              <span>{currentSlide.badge}</span>
            </div>

            {!countdown.isToday && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-xs font-bold font-mono">
                <Clock className="w-3.5 h-3.5 text-emerald-300" />
                <span>
                  {countdown.days} kun {String(countdown.hours).padStart(2, '0')}:
                  {String(countdown.minutes).padStart(2, '0')}:
                  {String(countdown.seconds).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>

          {/* Heading */}
          <div className="space-y-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.15] text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-[#c084fc] to-emerald-300">
                {currentSlide.titleHighlight}
              </span>
              <br />
              <span>{currentSlide.titleMain}</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-300 font-medium pt-2 max-w-lg">
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Primary CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={currentSlide.action}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7000FF] via-purple-600 to-emerald-600 hover:from-[#6000db] hover:to-emerald-500 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-[#7000FF]/40 active:scale-95 transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <span>{currentSlide.buttonText}</span>
            </button>

            <span className="px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-amber-200">
              🏷 Promokod: <code className="font-mono text-amber-300">AURA50</code> (-15%)
            </span>
          </div>

          {/* Carousel Dots */}
          <div className="flex items-center gap-2 pt-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  activeSlide === idx
                    ? 'w-6 h-2 bg-amber-400'
                    : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Slayd ${idx + 1}`}
              />
            ))}
          </div>

        </div>

        {/* Right Column: Festive 3D Floating Shopping Bag Artwork */}
        <div className="lg:col-span-5 relative flex items-center justify-center">

          {/* Floating Gift Badge */}
          <div className="absolute top-2 left-6 w-12 h-12 rounded-2xl bg-rose-500/20 backdrop-blur-md border border-rose-300/30 flex items-center justify-center text-rose-200 text-lg font-black shadow-lg shadow-purple-950/40 animate-bounce duration-1000 z-20">
            <Gift className="w-6 h-6" />
          </div>

          {/* Floating Percent Badge */}
          <div className="absolute top-6 right-6 w-11 h-11 rounded-2xl bg-amber-500/20 backdrop-blur-md border border-amber-300/30 flex items-center justify-center text-amber-200 shadow-lg z-20">
            <Percent className="w-5 h-5" />
          </div>

          {/* Floating Cart Badge */}
          <div className="absolute bottom-6 right-2 w-12 h-12 rounded-2xl bg-emerald-500/20 backdrop-blur-md border border-emerald-300/30 flex items-center justify-center text-emerald-200 text-lg font-black shadow-lg shadow-purple-950/40 z-20">
            <ShoppingCart className="w-6 h-6" />
          </div>

          {/* Main 3D Bag Image */}
          <div className="relative group cursor-pointer" onClick={onExploreClick}>
            <div className="absolute inset-0 bg-gradient-to-tr from-[#7000FF]/40 via-emerald-500/30 to-amber-400/30 rounded-full blur-2xl transform scale-75 group-hover:scale-90 transition-transform duration-500" />
            <img
              src="/assets/ui/hero_bag.png"
              alt="Aura Market Yangi Yil Sovg‘alari"
              className="relative z-10 max-h-72 w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(112,0,255,0.45)] group-hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>

      </div>

    </div>
  );
};

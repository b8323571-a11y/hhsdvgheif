import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  if (!visible) return null;

  return (
    <button
      onClick={scrollUp}
      aria-label="Yuqoriga qaytish"
      className="fixed bottom-20 lg:bottom-6 left-6 z-40 p-3.5 rounded-2xl bg-[#7000FF]/80 backdrop-blur-md border border-purple-400/30 text-white shadow-xl shadow-[#7000FF]/30 hover:bg-[#7000FF] hover:scale-110 active:scale-95 transition-all duration-300"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

import React from 'react';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Shirt, 
  Home, 
  Sparkles, 
  Dumbbell, 
  Grid2X2,
  ArrowRight
} from 'lucide-react';
import { CategoryType } from '../types';

interface CategoryBarProps {
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  categoryCounts: Record<string, number>;
}

interface CategoryItem {
  id: CategoryType;
  displayName: string;
  subName?: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}

const CATEGORY_ITEMS: CategoryItem[] = [
  { 
    id: 'Telefonlar', 
    displayName: 'Telefon', 
    subName: 'va gadjetlar', 
    icon: Smartphone,
    iconBg: 'from-blue-600/30 to-cyan-500/30',
    iconColor: 'text-cyan-400'
  },
  { 
    id: 'Kompyuterlar', 
    displayName: 'Kompyuter', 
    subName: 'va noutbuk', 
    icon: Laptop,
    iconBg: 'from-purple-600/30 to-indigo-500/30',
    iconColor: 'text-purple-400'
  },
  { 
    id: 'Elektronika', 
    displayName: 'Elektronika', 
    subName: '', 
    icon: Headphones,
    iconBg: 'from-slate-600/30 to-indigo-500/30',
    iconColor: 'text-indigo-300'
  },
  { 
    id: 'Kiyim-kechak', 
    displayName: 'Kiyim', 
    subName: 'va poyabzal', 
    icon: Shirt,
    iconBg: 'from-violet-600/30 to-purple-500/30',
    iconColor: 'text-violet-400'
  },
  { 
    id: 'Uy jihozlari', 
    displayName: 'Uy uchun', 
    subName: 'mahsulotlar', 
    icon: Home,
    iconBg: 'from-amber-600/30 to-orange-500/30',
    iconColor: 'text-amber-400'
  },
  { 
    id: 'Aksessuarlar', 
    displayName: 'Go‘zallik', 
    subName: 'va parvarish', 
    icon: Sparkles,
    iconBg: 'from-pink-600/30 to-rose-500/30',
    iconColor: 'text-pink-400'
  },
  { 
    id: 'Sport mahsulotlari', 
    displayName: 'Sport', 
    subName: 'mahsulotlari', 
    icon: Dumbbell,
    iconBg: 'from-emerald-600/30 to-teal-500/30',
    iconColor: 'text-emerald-400'
  },
  { 
    id: 'Kitoblar', 
    displayName: 'Boshqalar', 
    subName: '', 
    icon: Grid2X2,
    iconBg: 'from-purple-700/30 to-pink-600/30',
    iconColor: 'text-purple-300'
  }
];

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory
}) => {
  return (
    <div id="categories-section" className="space-y-4 my-6">
      
      {/* Header Row: Title & "Barchasi →" */}
      <div className="flex items-center justify-between">
        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
          Kategoriyalar
        </h3>

        <button
          onClick={() => onSelectCategory('Barchasi')}
          className="text-xs sm:text-sm font-bold text-purple-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer group"
        >
          <span>Barchasi</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* 8 Squircle Cards Grid matching uploaded image */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4 overflow-x-auto pb-2">
        {CATEGORY_ITEMS.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedCategory === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectCategory(item.id)}
              className={`group flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl sm:rounded-3xl border transition-all duration-300 cursor-pointer text-center select-none ${
                isSelected
                  ? 'bg-gradient-to-b from-[#7000FF]/40 to-[#4f46e5]/20 border-[#7000FF] shadow-lg shadow-[#7000FF]/30 scale-105'
                  : 'bg-[#18152e]/80 hover:bg-[#201c3d] border-purple-500/15 hover:border-purple-500/40 hover:scale-102'
              }`}
            >
              {/* Icon Container with subtle 3D glass look */}
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr ${item.iconBg} border border-white/10 flex items-center justify-center mb-2.5 shadow-inner transition-transform group-hover:scale-110 duration-200`}>
                <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${item.iconColor}`} />
              </div>

              {/* Category Name */}
              <div className="text-[11px] sm:text-xs font-bold leading-tight">
                <span className={isSelected ? 'text-white' : 'text-slate-300 group-hover:text-white'}>
                  {item.displayName}
                </span>
                {item.subName && (
                  <span className={`block text-[10px] ${isSelected ? 'text-purple-200' : 'text-slate-400'}`}>
                    {item.subName}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

    </div>
  );
};

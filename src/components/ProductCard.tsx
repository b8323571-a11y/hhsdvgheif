import React from 'react';
import { ShoppingCart, Heart, Star, Eye, Check } from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetails }) => {
  const { addItem, items } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const isFavorited = isWishlisted(product.id);
  const cartItem = items.find(item => item.product.id === product.id);
  const inCart = !!cartItem;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
    showToast(`«${product.name}» savatchaga qo‘shildi!`, 'success');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
    showToast(
      isFavorited ? 'Sevimlilardan o‘chirildi' : 'Sevimlilarga qo‘shildi!',
      isFavorited ? 'info' : 'success'
    );
  };

  return (
    <div 
      onClick={() => onOpenDetails(product)}
      className="group relative flex flex-col justify-between rounded-3xl bg-white/30 dark:bg-[#111625]/30 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-lg shadow-neu-flat dark:shadow-neu-dark-flat transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Top Media Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges container */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent && product.discountPercent > 0 ? (
            <span className="px-2.5 py-1 rounded-xl bg-rose-500 text-white text-[11px] font-black shadow-md">
              -{product.discountPercent}%
            </span>
          ) : null}
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-500 text-white text-[10px] font-extrabold uppercase shadow-md">
              Yangi
            </span>
          )}
          {product.isPopular && !product.discountPercent && (
            <span className="px-2.5 py-1 rounded-xl bg-brand-500 text-white text-[10px] font-extrabold uppercase shadow-md">
              Xit
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleToggleWishlist}
          aria-label="Sevimlilarga qo‘shish"
          className={`absolute top-3 right-3 z-10 p-2 rounded-xl backdrop-blur-md transition-all duration-200 shadow-md ${
            isFavorited
              ? 'bg-rose-500 text-white scale-110'
              : 'bg-white/80 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:bg-white dark:hover:bg-slate-800'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Button on Hover */}
        <div className="absolute inset-x-3 bottom-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block">
          <button
            onClick={(e) => { e.stopPropagation(); onOpenDetails(product); }}
            className="w-full py-2 px-3 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-800 dark:text-slate-100 text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-white dark:hover:bg-slate-800 transition-colors shadow-lg"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Tezkor ko‘rish</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-brand-600 dark:text-brand-400">
              {product.category}
            </span>
            <div className="flex items-center gap-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[10px] text-slate-400 font-normal">({product.reviewCount})</span>
            </div>
          </div>

          <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-brand-500 transition-colors line-clamp-2">
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-slate-400 block leading-tight">Narxi</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[11px] text-slate-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`p-2.5 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-200 active:scale-95 shadow-md ${
              inCart
                ? 'bg-emerald-600 text-white shadow-emerald-500/25'
                : 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-500/25'
            }`}
            title="Savatchaga qo‘shish"
          >
            {inCart ? (
              <>
                <Check className="w-4 h-4" />
                <span className="hidden sm:inline">Qo‘shildi ({cartItem.quantity})</span>
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Savatchaga</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShoppingCart, 
  Heart, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  Plus, 
  Minus,
  Sparkles,
  Check
} from 'lucide-react';
import { Product } from '../types';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenCheckout: () => void;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenCheckout,
  allProducts,
  onSelectProduct
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const isFavorited = isWishlisted(product.id);

  const handleAddToCart = () => {
    addItem(product, quantity);
    showToast(`${quantity} dona «${product.name}» savatchaga qo‘shildi!`, 'success');
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    onClose();
    onOpenCheckout();
  };

  const similarProducts = allProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-4xl rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Yopish"
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-100 dark:bg-slate-800/80 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 sm:p-8">
          
          {/* Left Column: Product Image */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              {product.discountPercent && product.discountPercent > 0 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-black shadow-lg">
                  -{product.discountPercent}% CHEGIRMA
                </div>
              )}
            </div>

            {/* Value Guarantees */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <Truck className="w-4 h-4 mx-auto text-brand-500 mb-1" />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block">Tezkor Yetkazish</span>
                <span className="text-[10px] text-slate-400">1 kunda</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <ShieldCheck className="w-4 h-4 mx-auto text-emerald-500 mb-1" />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block">Rasmiy Kafolat</span>
                <span className="text-[10px] text-slate-400">12 oygacha</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                <RotateCcw className="w-4 h-4 mx-auto text-purple-500 mb-1" />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 block">14 Kun Qaytarish</span>
                <span className="text-[10px] text-slate-400">Oson va bepul</span>
              </div>
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs">
                <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold">
                  {product.category}
                </span>
                <div className="flex items-center gap-1.5 text-amber-500 font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal">({product.reviewCount} sharhlar)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800/80">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-black text-brand-600 dark:text-brand-400">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Omborda {product.stock} dona mavjud</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Tavsif</h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Features List */}
              {product.features && product.features.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Asosiy afzalliklari</h4>
                  <ul className="space-y-1.5">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technical Specifications Table */}
              {product.specs && Object.keys(product.specs).length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Texnik xususiyatlari</h4>
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {Object.entries(product.specs).map(([k, v]) => (
                      <div key={k} className="flex justify-between py-2 px-3">
                        <span className="text-slate-500">{k}</span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions: Quantity + Add To Cart + Buy Now */}
            <div className="space-y-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-slate-900 dark:text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-30"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-brand-500 hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Savatchaga qo‘shish</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors ${
                    isFavorited
                      ? 'bg-rose-500 text-white border-rose-500'
                      : 'hover:text-rose-500 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Direct Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-brand-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Bir bosishda xarid qilish</span>
              </button>
            </div>

          </div>

        </div>

        {/* Similar Products Carousel at bottom */}
        {similarProducts.length > 0 && (
          <div className="bg-slate-50/50 dark:bg-slate-900/40 p-6 border-t border-slate-200/80 dark:border-slate-800/80">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
              O‘xshash mahsulotlar ({product.category})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {similarProducts.map(sim => (
                <div
                  key={sim.id}
                  onClick={() => onSelectProduct(sim)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 hover:border-brand-500/50 cursor-pointer transition-all hover:scale-[1.02]"
                >
                  <img src={sim.image} alt={sim.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="overflow-hidden">
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white truncate">{sim.name}</h5>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-extrabold">{formatPrice(sim.price)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  User, 
  CreditCard, 
  Banknote, 
  Truck, 
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, formatPhone } from '../utils/formatters';
import { api } from '../services/api';
import { Order } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess?: (order: Order) => void;
}

const CITIES = [
  'Toshkent shahri',
  'Toshkent viloyati',
  'Samarqand',
  'Buxoro',
  'Farg‘ona',
  'Andijon',
  'Namangan',
  'Xorazm',
  'Qashqadaryo',
  'Surxondaryo',
  'Navoiy',
  'Jizzax',
  'Sirdaryo'
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  onOrderSuccess
}) => {
  if (!isOpen) return null;

  const { items, subtotal, deliveryFee, discount, grandTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '+998 ');
  const [city, setCity] = useState('Toshkent shahri');
  const [address, setAddress] = useState(user?.address || '');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Naqd pul' | 'Payme' | 'Click' | 'Uzum Bank'>('Naqd pul');

  const [loading, setLoading] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim()) {
      showToast('Iltimos, ismingizni kiriting', 'error');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      showToast('Iltimos, telefon raqamingizni to‘liq kiriting', 'error');
      return;
    }
    if (!address.trim()) {
      showToast('Yetkazib berish manzilini kiriting', 'error');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        customerName: fullName,
        phone,
        city,
        address,
        note,
        paymentMethod,
        items: items.map(i => ({
          productId: i.product.id,
          productName: i.product.name,
          productImage: i.product.image,
          price: i.product.price,
          quantity: i.quantity
        })),
        subtotal,
        deliveryFee,
        discount,
        total: grandTotal
      };

      const newOrder = await api.createOrder(orderPayload);

      // Trigger Celebration Confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setConfirmedOrder(newOrder);
      clearCart();
      showToast('Buyurtmangiz muvaffaqiyatli qabul qilindi!', 'success');
      if (onOrderSuccess) onOrderSuccess(newOrder);

    } catch (err) {
      showToast('Xatolik yuz berdi. Iltimos qayta urinib ko‘ring.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fade-in">
      <div 
        className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {confirmedOrder ? 'Buyurtma Tasdiqlandi!' : 'Buyurtmani Rasmiylashtirish'}
              </h2>
              <p className="text-xs text-slate-400">
                {confirmedOrder ? 'Buyurtmangiz tayyorlanmoqda' : 'Yetkazib berish ma’lumotlarini to‘ldiring'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedOrder ? (
          /* Confirmation Success Screen */
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 mx-auto shadow-xl">
              <CheckCircle2 className="w-10 h-10 animate-bounce" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Rahmat, buyurtmangiz qabul qilindi!
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Kuryerimiz yaqin vaqt ichida siz bilan bog‘lanadi. Buyurtma holatini profilingiz orqali kuzatib borishingiz mumkin.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-left space-y-3">
              <div className="flex justify-between items-center text-xs pb-3 border-b border-slate-200 dark:border-slate-800">
                <span className="text-slate-400">Buyurtma raqami:</span>
                <span className="font-mono font-bold text-brand-600 dark:text-brand-400 text-sm">
                  #{confirmedOrder.id}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Qabul qiluvchi:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{confirmedOrder.customerName}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Telefon:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{confirmedOrder.phone}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Manzil:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{confirmedOrder.city}, {confirmedOrder.address}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">To‘lov usuli:</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-slate-900 dark:text-white">Jami to‘lov summasi:</span>
                <span className="text-brand-600 dark:text-brand-400">{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3.5 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition-all"
            >
              Xarid qilishda davom etish
            </button>
          </div>
        ) : (
          /* Checkout Order Form */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            
            {/* Customer Information */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                1. Qabul qiluvchi ma’lumotlari
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    To‘liq ism va familiya *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alisher Navoiy"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/40"
                    />
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Telefon raqam *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      placeholder="+998 (90) 123-45-67"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/40"
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Shahar / Viloyat *
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/40"
                  >
                    {CITIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Yetkazib berish manzili *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Tuman, ko‘cha, uy raqami, xonadon"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500/40"
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Kuryer uchun eslatma (ixtiyoriy)
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Masalan: Domofon kodi #45, 3-qavat"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                2. To‘lov usuli
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { id: 'Naqd pul', icon: Banknote, label: 'Naqd pul' },
                  { id: 'Payme', icon: CreditCard, label: 'Payme' },
                  { id: 'Click', icon: CreditCard, label: 'Click' },
                  { id: 'Uzum Bank', icon: CreditCard, label: 'Uzum Pay' },
                ].map(({ id, icon: Icon, label }) => {
                  const isSelected = paymentMethod === id;
                  return (
                    <button
                      type="button"
                      key={id}
                      onClick={() => setPaymentMethod(id as any)}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold shadow-md'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1.5" />
                      <span className="text-xs block">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Review Box */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Mahsulotlar soni:</span>
                <span className="font-semibold text-slate-900 dark:text-white">{items.length} dona</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Yetkazib berish:</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {deliveryFee === 0 ? <span className="text-emerald-500 font-bold">Bepul</span> : formatPrice(deliveryFee)}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-rose-500">
                  <span>Chegirma:</span>
                  <span className="font-bold">-{formatPrice(discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-slate-200 dark:border-slate-800 font-extrabold text-sm text-slate-900 dark:text-white">
                <span>Jami to‘lov:</span>
                <span className="text-base text-brand-600 dark:text-brand-400">{formatPrice(grandTotal)}</span>
              </div>
            </div>

            {/* Murojaat support contacts */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-slate-700 dark:text-slate-300">
              <span className="text-slate-500 dark:text-slate-400">Murojaat uchun:</span>
              <div className="flex items-center gap-3 font-semibold">
                <a href="tel:+998700380815" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                  📞 700380815
                </a>
                <a href="mailto:b18193821@gmail.com" className="text-[#7000FF] dark:text-purple-400 hover:underline">
                  ✉️ b18193821@gmail.com
                </a>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Buyurtmani Tasdiqlash ({formatPrice(grandTotal)})</span>
                </>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Sparkles, 
  Send, 
  Bot, 
  User as UserIcon, 
  RotateCcw, 
  ShoppingCart, 
  Eye, 
  Check, 
  Zap,
  HelpCircle
} from 'lucide-react';
import { ChatMessage, Product } from '../types';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProductDetails: (product: Product) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-init-1',
    sender: 'ai',
    text: "Assalomu alaykum! Men **AuraMarket AI** — sizning shaxsiy aqlli yordamchingizman.\n\nMenga istalgan mahsulot nomini yozing (masalan: *iPhone, noutbuk, changyutgich, soat, quloqchin, kitob, kiyim*) yoki xohlagan savolingizni bering. Men sizga kerakli tovarlarni o'z rasmi, narxi va to'liq ma'lumotlari bilan chiqarib beraman!",
    timestamp: 'Hozir'
  }
];

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  onOpenProductDetails
}) => {
  if (!isOpen) return null;

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem('auramarket_ai_chat');
      return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
    } catch {
      return INITIAL_MESSAGES;
    }
  });

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addItem, items } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    sessionStorage.setItem('auramarket_ai_chat', JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.sendAIChatMessage(text, messages);

      const aiMsg: ChatMessage = {
        id: 'msg-' + (Date.now() + 1),
        sender: 'ai',
        text: res.reply,
        recommendedProducts: res.recommendedProducts,
        source: res.source,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      showToast('AI javob berishda xatolik yuz berdi', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages(INITIAL_MESSAGES);
    sessionStorage.removeItem('auramarket_ai_chat');
    showToast('Suhbat tarixi tozalandi', 'info');
  };

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1);
    showToast(`«${product.name}» savatchaga qo‘shildi!`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 animate-fade-in">
      <div 
        className="relative w-full max-w-3xl h-[90vh] max-h-[780px] rounded-3xl bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-900 rounded-full" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base">
                  AuraMarket AI Shopping Maslahatchi
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 text-[10px] font-bold border border-indigo-500/20">
                  Gemini AI
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                  Onlayn
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Katalog asosida haqiqiy va aniq tavsiyalar
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleClearChat}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
              title="Suhbatni tozalash"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat message history container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[90%] sm:max-w-[85%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              {/* Avatar */}
              <div className="shrink-0 pt-0.5">
                {msg.sender === 'ai' ? (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500 to-purple-600 flex items-center justify-center text-white shadow-md">
                    <Bot className="w-4 h-4" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200">
                    <UserIcon className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Message Bubble */}
              <div className="space-y-3">
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-brand-600 text-white rounded-tr-none shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60 shadow-sm'
                  }`}
                >
                  <div className="whitespace-pre-wrap space-y-2">
                    {msg.text.split('\n').map((line, i) => {
                      if (!line.trim()) return <br key={i} />;
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                </div>

                {/* Embedded Product Recommendations */}
                {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {msg.recommendedProducts.map((prod) => {
                      const isInCart = items.some(it => it.product.id === prod.id);
                      return (
                        <div
                          key={prod.id}
                          onClick={() => {
                            onClose();
                            onOpenProductDetails(prod);
                          }}
                          className="group p-3 rounded-2xl bg-white dark:bg-[#131b2e] border-2 border-purple-500/20 hover:border-[#7000FF] shadow-lg hover:shadow-2xl hover:shadow-[#7000FF]/20 transition-all cursor-pointer flex gap-3.5 items-center"
                        >
                          <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                            {prod.discountPercent && prod.discountPercent > 0 && (
                              <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-md bg-rose-500 text-white text-[9px] font-black shadow">
                                -{prod.discountPercent}%
                              </span>
                            )}
                          </div>

                          <div className="flex-1 flex flex-col justify-between overflow-hidden min-w-0 py-0.5">
                            <div>
                              <span className="text-[10px] font-bold text-[#7000FF] dark:text-purple-400 uppercase tracking-wide block">
                                {prod.category}
                              </span>
                              <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-[#7000FF] transition-colors">
                                {prod.name}
                              </h4>
                              <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-emerald-400 mt-1">
                                {formatPrice(prod.price)}
                              </p>
                            </div>

                            <div className="flex items-center gap-2 pt-2">
                              <button
                                onClick={(e) => handleAddToCart(prod, e)}
                                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95 ${
                                  isInCart
                                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/30'
                                    : 'bg-[#7000FF] hover:bg-[#6000db] text-white shadow-[#7000FF]/30'
                                }`}
                              >
                                {isInCart ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Qo‘shildi</span>
                                  </>
                                ) : (
                                  <>
                                    <ShoppingCart className="w-3.5 h-3.5" />
                                    <span>Savatchaga</span>
                                  </>
                                )}
                              </button>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onClose();
                                  onOpenProductDetails(prod);
                                }}
                                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 border border-slate-200 dark:border-slate-700 transition-colors"
                                title="Batafsil ko‘rish"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="flex items-center gap-2 px-1">
                  <span className="text-[10px] text-slate-400">
                    {msg.timestamp}
                  </span>
                  {msg.sender === 'ai' && msg.source && msg.source.toLowerCase().includes('gemini') && (
                    <span className="text-[10px] font-semibold text-indigo-500 dark:text-indigo-400">
                      • {msg.source}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500 to-purple-600 flex items-center justify-center text-white">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-4 rounded-2xl rounded-tl-none bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-bounce [animation-delay:0.4s]" />
                </div>
                <span>Katalog tahlil qilinmoqda...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick AI Suggestions + Input Bar */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {[
              { label: '🔍 Kiritilgan mahsulotlarni tekshir', query: 'Kiritilgan barcha mahsulotlarni va yangi tovarlarni tekshirib ber' },
              { label: '🆕 Yangi qo‘shilgan tovarlar', query: 'Saytga yangi kiritilgan mahsulotlarni ko‘rsat va tahlil qil' },
              { label: '💰 Eng arzon mahsulotlar', query: 'Eng arzon mahsulotlarni ko‘rsat' }
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={loading}
                onClick={() => handleSendMessage(chip.query)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-brand-500/10 hover:text-brand-600 dark:hover:text-brand-300 border border-slate-200 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-300 transition-all disabled:opacity-50"
              >
                {chip.label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="AI maslahatchidan so‘rang (masalan: 1 mln so‘mga qanday sovg‘a olsam bo‘ladi?)..."
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-3 rounded-2xl bg-brand-600 hover:bg-brand-700 disabled:opacity-40 text-white transition-all shadow-md active:scale-95 shrink-0"
              title="Yuborish"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

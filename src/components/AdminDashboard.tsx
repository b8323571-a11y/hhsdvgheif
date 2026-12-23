import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  DollarSign,
  Edit2,
  Eye,
  EyeOff,
  FolderKanban,
  HelpCircle,
  Home,
  KeyRound,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Snowflake,
  Sparkles,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  Video,
  X
} from 'lucide-react';
import { Product, Order, OrderStatus, CategoryType } from '../types';
import { formatPrice, formatDate } from '../utils/formatters';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import {
  AdminCategoryItem,
  AdminNotificationItem,
  AdminSection,
  AdminUserItem,
  AdminVideoItem,
  INITIAL_ADMIN_CATEGORIES,
  INITIAL_ADMIN_USERS,
  INITIAL_ADMIN_VIDEOS,
  INITIAL_NOTIFICATIONS,
  ORDER_STATUS_SLICES,
  SALES_DATA,
  SAMPLE_RECENT_ORDERS,
  TimeFilter,
  formatAdminStatus
} from './admin/adminData';
import {
  MiniSparkline,
  OrderStatusDonut,
  RocketIllustration,
  SalesAnalyticsChart
} from './admin/AdminCharts';
import {
  AdminAnalyticsPage,
  AdminCategoriesPage,
  AdminHelpPage,
  AdminNotificationsPage,
  AdminSettingsPage,
  AdminUsersPage,
  AdminVideosPage
} from './admin/AdminSections';
import {
  AdminSnowOverlay,
  HangingOrnaments,
  MiniPineTreeIcon
} from './admin/AdminNewYearDecor';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  onRefreshData: () => void;
}

const CATEGORIES: CategoryType[] = [
  'Elektronika',
  'Telefonlar',
  'Kompyuterlar',
  'Kiyim-kechak',
  'Aksessuarlar',
  'Uy jihozlari',
  'Sport mahsulotlari',
  'Kitoblar'
];

const CARD_CLS = 'rounded-2xl admin-neu-card';

const ADMIN_AVATAR =
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&q=80';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  isOpen,
  onClose,
  products,
  orders,
  onRefreshData
}) => {
  const { showToast } = useToast();

  // Hidden Admin Auth Gate state
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  // Navigation & Layout state
  const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [adminSnowEnabled, setAdminSnowEnabled] = useState(true);
  const [globalSearch, setGlobalSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7 kun');

  // Management data states
  const [managedUsers, setManagedUsers] = useState<AdminUserItem[]>(INITIAL_ADMIN_USERS);
  const [categories, setCategories] = useState<AdminCategoryItem[]>(INITIAL_ADMIN_CATEGORIES);
  const [videos, setVideos] = useState<AdminVideoItem[]>(INITIAL_ADMIN_VIDEOS);
  const [notifications, setNotifications] = useState<AdminNotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Orders filters & details modal
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('Barchasi');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Products CRUD & AI Inspection
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<string>('Barchasi');
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<CategoryType>('Elektronika');
  const [formPrice, setFormPrice] = useState('');
  const [formOriginalPrice, setFormOriginalPrice] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formStock, setFormStock] = useState('10');

  const [aiInspecting, setAiInspecting] = useState(false);
  const [lastAiProductCheck, setLastAiProductCheck] = useState<{
    productName: string;
    category: string;
    score: number;
    status: 'approved' | 'warning' | 'critical';
    statusLabel: string;
    checks: { field: string; ok: boolean; message: string }[];
    suggestions: string[];
  } | null>(null);
  const [aiReport, setAiReport] = useState<{
    aiSummary: string;
    summary: {
      total: number;
      healthyCount: number;
      newAddedCount: number;
      warningCount: number;
    };
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setCheckingSession(true);
    setLoginError(null);
    api.checkAdminSession().then((res) => {
      if (!active) return;
      setAdminAuthenticated(Boolean(res.isAdmin));
      setCheckingSession(false);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginPassword) {
      setLoginError('Admin parolini kiriting');
      return;
    }
    setLoggingIn(true);
    try {
      await api.adminLogin(loginPassword);
      setAdminAuthenticated(true);
      setLoginPassword('');
      showToast('Auram Market Admin paneliga xush kelibsiz!', 'success');
    } catch (err: any) {
      const msg = err?.message || 'Admin paroli noto‘g‘ri';
      setLoginError(msg);
      showToast(msg, 'error');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      await api.adminLogout();
    } finally {
      setAdminAuthenticated(false);
      setActiveSection('dashboard');
      setProfileMenuOpen(false);
      showToast('Admin paneldan chiqildi', 'info');
      onClose();
    }
  };

  const handleAiInspectProducts = async () => {
    setAiInspecting(true);
    try {
      const res = await api.inspectProducts();
      setAiReport(res);
      showToast('AI barcha kiritilgan mahsulotlarni tekshirdi!', 'success');
    } catch {
      showToast('AI tekshiruvida xatolik yuz berdi', 'error');
    } finally {
      setAiInspecting(false);
    }
  };

  const handleOpenCreate = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Elektronika');
    setFormPrice('');
    setFormOriginalPrice('');
    setFormImage('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80');
    setFormDescription('');
    setFormStock('10');
    setIsEditingModalOpen(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormCategory(p.category);
    setFormPrice(p.price.toString());
    setFormOriginalPrice(p.originalPrice ? p.originalPrice.toString() : '');
    setFormImage(p.image);
    setFormDescription(p.description);
    setFormStock(p.stock.toString());
    setIsEditingModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice.trim()) {
      showToast('Iltimos nom va narxni kiriting', 'error');
      return;
    }

    try {
      const payload: Partial<Product> = {
        name: formName,
        category: formCategory,
        price: Number(formPrice),
        originalPrice: formOriginalPrice ? Number(formOriginalPrice) : undefined,
        discountPercent:
          formOriginalPrice && Number(formOriginalPrice) > Number(formPrice)
            ? Math.round(((Number(formOriginalPrice) - Number(formPrice)) / Number(formOriginalPrice)) * 100)
            : 0,
        image: formImage || 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&q=80',
        description: formDescription,
        stock: Number(formStock) || 10
      };

      let savedRes: Product & { aiCheck?: any };
      if (editingProduct && editingProduct.id) {
        savedRes = await api.updateProduct(editingProduct.id, payload);
        showToast('Mahsulot tahrirlandi va AI tekshiruvidan o‘tdi!', 'success');
      } else {
        savedRes = await api.createProduct(payload);
        showToast('Yangi mahsulot qo‘shildi va AI tekshiruvidan o‘tdi!', 'success');
      }

      if (savedRes?.aiCheck) {
        setLastAiProductCheck(savedRes.aiCheck);
      } else {
        try {
          const check = await api.checkProductWithAI(savedRes);
          setLastAiProductCheck(check);
        } catch {}
      }

      setActiveSection('products');
      setIsEditingModalOpen(false);
      onRefreshData();
    } catch {
      showToast('Mahsulotni saqlashda xatolik yuz berdi', 'error');
    }
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    if (window.confirm(`Haqiqatan ham «${name}» mahsulotini o‘chirmoqchimisiz?`)) {
      try {
        await api.deleteProduct(id);
        showToast('Mahsulot o‘chirildi', 'info');
        onRefreshData();
      } catch {
        showToast('O‘chirishda xatolik', 'error');
      }
    }
  };

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      showToast(`Buyurtma holati «${newStatus}» ga o‘zgartirildi`, 'success');
      if (selectedOrder && selectedOrder.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
      onRefreshData();
    } catch {
      showToast('Holatni o‘zgartirishda xatolik', 'error');
    }
  };

  const handleUploadProductImage = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setFormImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ================= PASSWORD GATE =================
  if (checkingSession || !adminAuthenticated) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0B061C]/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in">
        <div className="relative w-full max-w-md rounded-3xl bg-gradient-to-br from-[#160B35] to-[#0E0726] border border-[#8B2CF5]/35 shadow-[0_0_60px_rgba(139,44,245,0.28)] overflow-hidden">
          <div className="p-5 border-b border-[#8B2CF5]/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B2CF5] to-[#6C35FF] flex items-center justify-center text-white shadow-[0_0_20px_rgba(139,44,245,0.55)]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-black text-white">Auram Market Admin</h2>
                <p className="text-[11px] text-[#A798D1]">Kirish uchun maxfiy parolni kiriting</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#A798D1] hover:text-white hover:bg-white/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {checkingSession ? (
              <div className="py-10 flex flex-col items-center gap-3 text-xs text-[#A798D1]">
                <div className="w-7 h-7 border-2 border-[#8B2CF5] border-t-transparent rounded-full animate-spin" />
                <span>Tekshirilmoqda...</span>
              </div>
            ) : (
              <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
                {loginError && (
                  <div className="p-3 rounded-2xl bg-orange-500/15 border border-orange-500/40 text-orange-300 text-xs font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#C4B5FD]">
                    Admin Paroli *
                  </label>
                  <div className="relative">
                    <input
                      type={showLoginPwd ? 'text' : 'password'}
                      required
                      autoFocus
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Maxfiy parolni kiriting..."
                      className="w-full pl-10 pr-11 py-3 rounded-2xl bg-[#0B061C] border border-[#8B2CF5]/30 text-sm text-white placeholder-[#7C6BA8] focus:outline-none focus:border-[#8B2CF5] focus:ring-2 focus:ring-[#8B2CF5]/35"
                    />
                    <Lock className="w-4 h-4 text-[#A798D1] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowLoginPwd(!showLoginPwd)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A798D1] hover:text-white"
                    >
                      {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] hover:opacity-95 text-white font-extrabold text-sm shadow-[0_0_24px_rgba(139,44,245,0.5)] flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>{loggingIn ? 'Tekshirilmoqda...' : 'Admin Panelga Kirish'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Sidebar Menu Items (Exact Uzbek names required)
  const navItems: { id: AdminSection; label: string; icon: React.ComponentType<any>; badge?: number }[] = [
    { id: 'dashboard', label: 'Bosh sahifa', icon: Home },
    { id: 'orders', label: 'Buyurtmalar', icon: ShoppingBag },
    { id: 'users', label: 'Foydalanuvchilar', icon: Users },
    { id: 'products', label: 'Mahsulotlar', icon: Package },
    { id: 'categories', label: 'Kategoriyalar', icon: FolderKanban },
    { id: 'videos', label: 'Videolar', icon: Video },
    { id: 'analytics', label: 'Statistika', icon: BarChart3 },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
    { id: 'notifications', label: 'Bildirishnomalar', icon: Bell, badge: unreadCount },
    { id: 'help', label: 'Yordam', icon: HelpCircle }
  ];

  // Stat cards (exact numbers from prompt)
  const statCards = [
    {
      id: 'orders',
      label: 'Jami buyurtmalar',
      value: '12,540',
      growth: '+12%',
      icon: ShoppingCart,
      iconBg: 'from-[#8B2CF5] to-[#6C35FF]',
      color: '#8B2CF5',
      spark: [12, 18, 16, 24, 21, 29, 34]
    },
    {
      id: 'users',
      label: 'Jami foydalanuvchilar',
      value: '24,780',
      growth: '+18%',
      icon: Users,
      iconBg: 'from-blue-500 to-cyan-500',
      color: '#38BDF8',
      spark: [10, 14, 19, 17, 25, 28, 36]
    },
    {
      id: 'products',
      label: 'Jami mahsulotlar',
      value: '1,248',
      growth: '+10%',
      icon: Package,
      iconBg: 'from-emerald-500 to-teal-500',
      color: '#10B981',
      spark: [14, 15, 18, 17, 21, 23, 27]
    },
    {
      id: 'revenue',
      label: 'Jami daromad',
      value: "98,750,000 so'm",
      growth: '+20%',
      icon: DollarSign,
      iconBg: 'from-amber-500 to-orange-500',
      color: '#F59E0B',
      spark: [16, 22, 19, 28, 31, 35, 44]
    }
  ];

  // Filtered products
  const filteredProducts = products.filter((p) => {
    const q = (productSearch || globalSearch).toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    const matchCat = productCategoryFilter === 'Barchasi' || p.category === productCategoryFilter;
    return matchSearch && matchCat;
  });

  // Filtered real orders
  const filteredOrders = orders.filter((o) => {
    const q = (orderSearch || globalSearch).toLowerCase();
    const matchSearch =
      !q ||
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.toLowerCase().includes(q);
    const matchStatus = orderStatusFilter === 'Barchasi' || o.status === orderStatusFilter;
    return matchSearch && matchStatus;
  });

  // Recent Orders table data (use real orders if available, blended or sample fallback)
  const recentOrderRows =
    orders.length >= 3
      ? orders.slice(0, 5).map((o, idx) => ({
          id: o.id,
          userName: o.customerName,
          userAvatar:
            SAMPLE_RECENT_ORDERS[idx % SAMPLE_RECENT_ORDERS.length].userAvatar,
          productName: o.items?.[0]?.productName || 'Mahsulot',
          productImage:
            o.items?.[0]?.productImage ||
            SAMPLE_RECENT_ORDERS[idx % SAMPLE_RECENT_ORDERS.length].productImage,
          amount: o.total,
          status: o.status,
          date: formatDate(o.createdAt)
        }))
      : SAMPLE_RECENT_ORDERS;

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#160B35] border-r border-[#8B2CF5]/20">
      {/* Brand Logo */}
      <div className="h-20 px-4 flex items-center justify-between border-b border-white/5 shrink-0">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B2CF5] to-[#6C35FF] flex items-center justify-center shadow-[0_0_22px_rgba(139,44,245,0.65)] shrink-0">
            <Crown className="w-5 h-5 text-white" />
          </div>
          {(!sidebarCollapsed || isMobile) && (
            <div className="truncate">
              <p className="text-base font-black tracking-tight text-white">
                Auram <span className="text-[#B980FF]">Market</span>
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#A798D1]">
                Admin Dashboard
              </p>
            </div>
          )}
        </div>

        {isMobile ? (
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="p-1.5 rounded-lg text-[#A798D1] hover:text-white hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => setSidebarCollapsed((v) => !v)}
            className="hidden lg:flex p-1.5 rounded-lg text-[#A798D1] hover:text-white hover:bg-[#8B2CF5]/20 transition-colors"
            title={sidebarCollapsed ? 'Menyuni ochish' : 'Menyuni yig‘ish'}
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                if (isMobile) setMobileDrawerOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white border border-[#C084FC]/60 shadow-[0_0_24px_rgba(139,44,245,0.45)]'
                  : 'text-[#C4B5FD] hover:text-white hover:bg-[#8B2CF5]/15 border border-transparent'
              }`}
              title={sidebarCollapsed && !isMobile ? item.label : undefined}
            >
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-white' : 'text-[#A855F7]'}`} />
              {(!sidebarCollapsed || isMobile) && (
                <span className="flex-1 text-left truncate">{item.label}</span>
              )}
              {(!sidebarCollapsed || isMobile) && item.badge && item.badge > 0 ? (
                <span className="px-2 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-extrabold">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}

        {/* Chiqish item */}
        <button
          onClick={handleAdminLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-orange-300 hover:text-white hover:bg-orange-500/20 border border-transparent transition-all mt-2"
        >
          <LogOut className="w-5 h-5 shrink-0 text-orange-400" />
          {(!sidebarCollapsed || isMobile) && <span>Chiqish</span>}
        </button>
      </nav>

      {/* Auram Market Pro Promo Card */}
      {(!sidebarCollapsed || isMobile) && (
        <div className="p-3.5 shrink-0">
          <div className="relative overflow-hidden rounded-2xl admin-neu-card p-4 space-y-2.5">
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#8B2CF5]/35 blur-2xl" />
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#8B2CF5] to-[#C084FC] flex items-center justify-center text-white shadow-[0_0_16px_rgba(139,44,245,0.5)]">
                <Crown className="w-4 h-4" />
              </div>
              <MiniPineTreeIcon className="w-7 h-7 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
            </div>
            <div>
              <p className="text-sm font-black text-white">Auram Market Pro</p>
              <p className="text-[11px] text-[#B9A7E6] leading-snug mt-0.5">
                Yangi Yil bayramona AI tahlil va cheksiz vositalar.
              </p>
            </div>
            <button
              onClick={() => setActiveSection('analytics')}
              className="w-full py-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-extrabold shadow-[0_0_16px_rgba(139,44,245,0.45)] hover:opacity-95 transition-opacity"
            >
              Batafsil ko‘rish
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // ================= MAIN DASHBOARD SHELL =================
  return (
    <div className="fixed inset-0 z-50 bg-[#0B061C] text-white flex overflow-hidden font-sans">
      {adminSnowEnabled && <AdminSnowOverlay />}

      {/* Desktop / Tablet Fixed Left Sidebar */}
      <aside
        className={`hidden md:block shrink-0 transition-all duration-300 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-[60] md:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10">
            {renderSidebarContent(true)}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#0B061C]">
        {/* Top Header */}
        <header className="relative h-20 shrink-0 px-4 sm:px-6 lg:px-8 border-b border-white/5 bg-[#0F0826]/90 backdrop-blur-xl flex items-center justify-between gap-4 z-20">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="md:hidden p-2 rounded-xl admin-neu-btn text-[#C4B5FD]"
              aria-label="Menyu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-[#A798D1] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Qidiruv..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl admin-neu-inset text-sm text-white placeholder-[#8B7BB8] focus:outline-none focus:border-[#8B2CF5] focus:ring-2 focus:ring-[#8B2CF5]/30 transition-all"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Admin Snow Toggle */}
            <button
              onClick={() => setAdminSnowEnabled((v) => !v)}
              className={`p-2.5 rounded-xl admin-neu-btn transition-all ${
                adminSnowEnabled ? 'text-sky-300' : 'text-[#8B7BB8]'
              }`}
              title={adminSnowEnabled ? 'Qor yog‘ishini o‘chirish' : 'Qor yog‘ishini yoqish'}
            >
              <Snowflake className={`w-4 h-4 ${adminSnowEnabled ? 'animate-spin [animation-duration:10s]' : ''}`} />
            </button>

            {/* Back to site */}
            <button
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl admin-neu-btn text-xs font-bold text-[#C4B5FD] hover:text-white transition-all"
              title="Saytga qaytish"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Sayt</span>
            </button>

            {/* Notification Bell */}
            <button
              onClick={() => setActiveSection('notifications')}
              className="relative p-2.5 rounded-xl admin-neu-btn text-[#C4B5FD] hover:text-white transition-all"
              aria-label="Bildirishnomalar"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-[#8B2CF5] to-pink-500 text-white text-[10px] font-black flex items-center justify-center shadow-[0_0_12px_rgba(139,44,245,0.8)]">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-[#160B35] border border-[#8B2CF5]/25 hover:border-[#8B2CF5]/60 transition-all"
              >
                <img
                  src={ADMIN_AVATAR}
                  alt="Admin"
                  className="w-9 h-9 rounded-xl object-cover border border-[#8B2CF5]/50"
                />
                <div className="hidden sm:block text-left leading-tight">
                  <p className="text-xs font-extrabold text-white">Admin</p>
                  <p className="text-[10px] font-semibold text-[#B980FF]">Super Admin</p>
                </div>
                <ChevronDown className="w-4 h-4 text-[#A798D1] hidden sm:block" />
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-[#160B35] border border-[#8B2CF5]/35 shadow-[0_16px_40px_rgba(0,0,0,0.6)] p-1.5 z-50">
                  <button
                    onClick={() => {
                      setActiveSection('settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-[#D8CCF7] hover:bg-[#8B2CF5]/20 hover:text-white"
                  >
                    <Settings className="w-4 h-4 text-[#A855F7]" />
                    <span>Sozlamalar</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveSection('settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-[#D8CCF7] hover:bg-[#8B2CF5]/20 hover:text-white"
                  >
                    <KeyRound className="w-4 h-4 text-[#A855F7]" />
                    <span>Parolni o‘zgartirish</span>
                  </button>
                  <div className="my-1 border-t border-white/10" />
                  <button
                    onClick={handleAdminLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-orange-300 hover:bg-orange-500/20"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Chiqish</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Scrollable Workspace */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {/* ================= 1. DASHBOARD HOME ================= */}
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              {/* Welcome Heading */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    Assalomu alaykum, Admin!
                  </h1>
                  <p className="text-sm text-[#B9A7E6] mt-1">
                    Auram Market admin paneliga xush kelibsiz
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full admin-neu-card text-xs font-bold text-amber-200 w-fit">
                  <MiniPineTreeIcon className="w-4 h-4" />
                  <span>Yangi Yil 2027</span>
                </span>
              </div>

              {/* Promotional Banner with Hanging New Year Ornaments & 3D Purple Rocket */}
              <div className="relative overflow-hidden rounded-3xl admin-neu-card bg-gradient-to-r from-[#2D1073] via-[#4C1D95] to-[#1A0B42] px-6 pt-12 pb-6 sm:px-10 sm:pt-14 sm:pb-7 flex flex-col sm:flex-row items-center justify-between gap-6">
                <HangingOrnaments />
                <div className="absolute -left-16 -top-16 w-64 h-64 rounded-full bg-[#8B2CF5]/30 blur-3xl pointer-events-none" />
                <div className="absolute right-10 -bottom-20 w-72 h-72 rounded-full bg-[#6C35FF]/35 blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-3 text-center sm:text-left max-w-xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold text-[#F3E8FF]">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Rekord savdo natijalari</span>
                  </span>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                    Auram Market — Katta imkoniyatlar sari!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#DDD6FE] leading-relaxed">
                    Bugungi buyurtmalar, foydalanuvchilar faolligi va savdo o‘sishini yagona zamonaviy boshqaruv markazidan kuzating.
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2.5 pt-1">
                    <button
                      onClick={handleOpenCreate}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-black hover:opacity-95 transition-opacity shadow-lg inline-flex items-center gap-1.5"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Mahsulot qo‘shish</span>
                    </button>
                    <button
                      onClick={() => setActiveSection('products')}
                      className="px-5 py-2.5 rounded-xl bg-white text-[#2E1065] text-xs font-black hover:bg-[#F3E8FF] transition-colors shadow-lg"
                    >
                      Mahsulotlarni boshqarish
                    </button>
                    <button
                      onClick={() => setActiveSection('analytics')}
                      className="px-5 py-2.5 rounded-xl bg-[#8B2CF5]/40 border border-white/25 text-white text-xs font-bold hover:bg-[#8B2CF5]/60 transition-colors"
                    >
                      Statistikani ko‘rish
                    </button>
                  </div>
                </div>

                <div className="relative z-10 shrink-0">
                  <RocketIllustration />
                </div>
              </div>

              {/* 4 Premium Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {statCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.id}
                      className={`${CARD_CLS} p-5 hover:border-[#8B2CF5]/55 hover:-translate-y-0.5 transition-all duration-300`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${card.iconBg} flex items-center justify-center text-white shadow-lg`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-extrabold">
                          {card.growth}
                        </span>
                      </div>

                      <div className="mt-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xl sm:text-2xl font-black text-white tracking-tight truncate">
                            {card.value}
                          </p>
                          <p className="text-xs font-medium text-[#A798D1] mt-1">{card.label}</p>
                        </div>
                        <MiniSparkline id={card.id} data={card.spark} color={card.color} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sales Analytics & Order Status Charts */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                <div className={`${CARD_CLS} p-5 sm:p-6 xl:col-span-2 space-y-4`}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white">
                        Savdo statistikasi
                      </h3>
                      <p className="text-xs text-[#A798D1]">
                        Oxirgi {timeFilter} bo‘yicha daromad dinamikasi
                      </p>
                    </div>
                    <div className="flex items-center gap-1 admin-neu-inset p-1 rounded-xl">
                      {(['7 kun', '30 kun', '90 kun', '1 yil'] as TimeFilter[]).map((tf) => (
                        <button
                          key={tf}
                          onClick={() => setTimeFilter(tf)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                            timeFilter === tf
                              ? 'bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white shadow-[0_0_14px_rgba(139,44,245,0.5)]'
                              : 'text-[#A798D1] hover:text-white'
                          }`}
                        >
                          {tf}
                        </button>
                      ))}
                    </div>
                  </div>
                  <SalesAnalyticsChart data={SALES_DATA[timeFilter]} />
                </div>

                <div className={`${CARD_CLS} p-5 sm:p-6 space-y-4`}>
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white">
                      Buyurtmalar holati
                    </h3>
                    <p className="text-xs text-[#A798D1]">Holatlar bo‘yicha taqsimot</p>
                  </div>
                  <OrderStatusDonut slices={ORDER_STATUS_SLICES} />
                </div>
              </div>

              {/* Recent Orders Table & Active Users */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                {/* Recent Orders */}
                <div className={`${CARD_CLS} xl:col-span-2 overflow-hidden flex flex-col`}>
                  <div className="p-5 border-b border-white/5 flex items-center justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white">
                        So'nggi buyurtmalar
                      </h3>
                      <p className="text-xs text-[#A798D1]">Oxirgi kelib tushgan xaridlar ro‘yxati</p>
                    </div>
                    <button
                      onClick={() => setActiveSection('orders')}
                      className="text-xs font-bold text-[#C084FC] hover:text-white transition-colors"
                    >
                      Barchasi →
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#0B061C]/60 text-[#A798D1] uppercase text-[10px] tracking-wider border-b border-white/5">
                        <tr>
                          <th className="p-4">#</th>
                          <th className="p-4">Foydalanuvchi</th>
                          <th className="p-4">Mahsulot</th>
                          <th className="p-4">Summa</th>
                          <th className="p-4">Holat</th>
                          <th className="p-4">Sana</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {recentOrderRows.map((row) => {
                          const st = formatAdminStatus(row.status);
                          return (
                            <tr key={row.id} className="hover:bg-[#8B2CF5]/5 transition-colors">
                              <td className="p-4 font-mono font-bold text-[#C4B5FD] whitespace-nowrap">
                                #{row.id}
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={row.userAvatar}
                                    alt={row.userName}
                                    className="w-8 h-8 rounded-full object-cover border border-[#8B2CF5]/40"
                                  />
                                  <span className="font-bold text-white">{row.userName}</span>
                                </div>
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={row.productImage}
                                    alt={row.productName}
                                    className="w-8 h-8 rounded-lg object-cover border border-white/10"
                                  />
                                  <span className="text-[#E2D9F9] max-w-[160px] truncate">
                                    {row.productName}
                                  </span>
                                </div>
                              </td>
                              <td className="p-4 font-extrabold text-white whitespace-nowrap">
                                {formatPrice(row.amount)}
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${st.className}`}
                                >
                                  {st.label}
                                </span>
                              </td>
                              <td className="p-4 text-[#A798D1] whitespace-nowrap">{row.date}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Active Users */}
                <div className={`${CARD_CLS} p-5 space-y-4`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white">
                        Faol foydalanuvchilar
                      </h3>
                      <p className="text-xs text-[#A798D1]">Hozir saytda faol mijozlar</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10px] font-bold text-emerald-300">
                      {managedUsers.filter((u) => u.online).length} onlayn
                    </span>
                  </div>

                  <div className="space-y-3">
                    {managedUsers.slice(0, 5).map((u) => (
                      <div
                        key={u.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#0B061C]/60 border border-white/5 hover:border-[#8B2CF5]/35 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative shrink-0">
                            <img
                              src={u.avatar}
                              alt={u.name}
                              className="w-10 h-10 rounded-full object-cover border border-[#8B2CF5]/40"
                            />
                            <span
                              className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#0B061C] ${
                                u.online ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-slate-500'
                              }`}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">{u.name}</p>
                            <p className="text-[11px] text-[#A798D1] truncate">
                              {u.online ? 'Onlayn' : u.lastActive}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            showToast(`${u.name} ga xabar oynasi tez orada ochiladi`, 'info')
                          }
                          className="p-2 rounded-xl bg-[#8B2CF5]/15 text-[#C084FC] hover:bg-[#8B2CF5]/30 hover:text-white transition-colors shrink-0"
                          title="Xabar yuborish"
                        >
                          <MessageSquare className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= 2. REAL ORDERS MANAGEMENT ================= */}
          {activeSection === 'orders' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black text-white">Buyurtmalar</h2>
                  <p className="text-xs text-[#A798D1]">
                    Barcha buyurtmalar, mijoz ma’lumotlari va holat boshqaruvi ({orders.length} ta)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <input
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Buyurtma ID yoki mijoz..."
                      className="pl-9 pr-3 py-2 rounded-xl bg-[#160B35] border border-[#8B2CF5]/25 text-xs text-white placeholder-[#7C6BA8] focus:outline-none focus:border-[#8B2CF5] w-56"
                    />
                    <Search className="w-3.5 h-3.5 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                  <select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#160B35] border border-[#8B2CF5]/25 text-xs font-bold text-white focus:outline-none"
                  >
                    <option value="Barchasi">Barcha holatlar</option>
                    <option value="Kutilmoqda">Kutilmoqda</option>
                    <option value="Tayyorlanmoqda">Tayyorlanmoqda</option>
                    <option value="Yetkazilmoqda">Yetkazilmoqda</option>
                    <option value="Yetkazib berildi">Yetkazib berildi</option>
                    <option value="Bekor qilindi">Bekor qilindi</option>
                  </select>
                </div>
              </div>

              <div className={`${CARD_CLS} overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0B061C]/60 text-[#A798D1] uppercase text-[10px] tracking-wider border-b border-white/5">
                      <tr>
                        <th className="p-4">ID & Sana</th>
                        <th className="p-4">Mijoz</th>
                        <th className="p-4">Mahsulotlar</th>
                        <th className="p-4">Summa</th>
                        <th className="p-4">To‘lov</th>
                        <th className="p-4">Holat</th>
                        <th className="p-4 text-right">Batafsil</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="p-8 text-center text-[#A798D1]">
                            Mos buyurtmalar topilmadi.
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((order) => (
                          <tr key={order.id} className="hover:bg-[#8B2CF5]/5 transition-colors">
                            <td className="p-4 whitespace-nowrap">
                              <span className="font-mono font-bold text-[#C4B5FD] block">
                                #{order.id}
                              </span>
                              <span className="text-[10px] text-[#A798D1]">
                                {formatDate(order.createdAt)}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className="font-bold text-white block">
                                {order.customerName}
                              </span>
                              <span className="text-[11px] text-[#A798D1] block">
                                {order.phone}
                              </span>
                            </td>
                            <td className="p-4 text-[#E2D9F9] whitespace-nowrap">
                              {order.items.reduce((s, it) => s + it.quantity, 0)} dona mahsulot
                            </td>
                            <td className="p-4 font-extrabold text-white whitespace-nowrap">
                              {formatPrice(order.total)}
                            </td>
                            <td className="p-4 text-[#C4B5FD] whitespace-nowrap">
                              {order.paymentMethod}
                            </td>
                            <td className="p-4 whitespace-nowrap">
                              <select
                                value={order.status}
                                onChange={(e) =>
                                  handleStatusChange(order.id, e.target.value as OrderStatus)
                                }
                                className="px-2.5 py-1.5 rounded-lg border border-[#8B2CF5]/30 bg-[#0B061C] text-xs font-bold text-white"
                              >
                                <option value="Kutilmoqda">Kutilmoqda</option>
                                <option value="Tayyorlanmoqda">Tayyorlanmoqda</option>
                                <option value="Yetkazilmoqda">Yetkazilmoqda</option>
                                <option value="Yetkazib berildi">Yetkazib berildi</option>
                                <option value="Bekor qilindi">Bekor qilindi</option>
                              </select>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => setSelectedOrder(order)}
                                className="px-3 py-1.5 rounded-lg bg-[#8B2CF5]/20 text-[#D0ACFF] hover:bg-[#8B2CF5]/35 font-bold"
                              >
                                Ko‘rish
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= 3. REAL PRODUCTS MANAGEMENT + AI INSPECT ================= */}
          {activeSection === 'products' && (
            <div className="space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-black text-white">Mahsulotlar boshqaruvi</h2>
                  <p className="text-xs text-[#A798D1]">
                    Jami {products.length} ta mahsulot — qo‘shish, tahrirlash, chegirma va AI nazorati
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <input
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Mahsulot qidirish..."
                      className="pl-9 pr-3 py-2 rounded-xl bg-[#160B35] border border-[#8B2CF5]/25 text-xs text-white placeholder-[#7C6BA8] focus:outline-none focus:border-[#8B2CF5] w-48"
                    />
                    <Search className="w-3.5 h-3.5 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>

                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-[#160B35] border border-[#8B2CF5]/25 text-xs font-bold text-white"
                  >
                    <option value="Barchasi">Barcha toifalar</option>
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={handleAiInspectProducts}
                    disabled={aiInspecting}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6C35FF] to-[#8B2CF5] text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_0_18px_rgba(139,44,245,0.45)] disabled:opacity-50"
                  >
                    <Sparkles className={`w-3.5 h-3.5 ${aiInspecting ? 'animate-spin' : ''}`} />
                    <span>{aiInspecting ? 'AI tekshirmoqda...' : 'AI bilan tekshirish'}</span>
                  </button>

                  <button
                    onClick={handleOpenCreate}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Yangi mahsulot</span>
                  </button>
                </div>
              </div>

              {lastAiProductCheck && (
                <div
                  className={`p-5 rounded-2xl admin-neu-card border space-y-4 animate-fade-in ${
                    lastAiProductCheck.status === 'approved'
                      ? 'border-emerald-500/45'
                      : lastAiProductCheck.status === 'warning'
                      ? 'border-amber-500/45'
                      : 'border-orange-500/55'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-lg ${
                          lastAiProductCheck.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : lastAiProductCheck.status === 'warning'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                        }`}
                      >
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-white">
                          AI Avtomatik Tekshiruv: {lastAiProductCheck.productName}
                        </p>
                        <p className="text-xs text-[#B9A7E6]">
                          {lastAiProductCheck.category} • {lastAiProductCheck.statusLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black ${
                          lastAiProductCheck.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : lastAiProductCheck.status === 'warning'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-orange-500/20 text-orange-300 border border-orange-500/40'
                        }`}
                      >
                        {lastAiProductCheck.score} / 100 ball
                      </span>
                      <button
                        onClick={() => setLastAiProductCheck(null)}
                        className="p-1.5 rounded-lg text-[#A798D1] hover:text-white hover:bg-white/10"
                        title="Yopish"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {lastAiProductCheck.checks.map((chk, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                          chk.ok
                            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                            : 'bg-orange-500/10 border-orange-500/30 text-orange-200'
                        }`}
                      >
                        {chk.ok ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <span className="font-bold text-white block">{chk.field}</span>
                          <span className="opacity-90">{chk.message}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {lastAiProductCheck.suggestions.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-[#0B061C]/70 border border-[#8B2CF5]/25 space-y-1">
                      <p className="text-[11px] font-extrabold text-[#C084FC]">
                        AI tavsiyalari:
                      </p>
                      <ul className="list-disc list-inside text-xs text-[#E2D9F9] space-y-0.5">
                        {lastAiProductCheck.suggestions.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {aiReport && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#8B2CF5]/15 to-[#6C35FF]/10 border border-[#8B2CF5]/40 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#D0ACFF]">
                      <Sparkles className="w-4 h-4" />
                      <span>AI Mahsulotlar Tekshiruvi</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded-full bg-[#0B061C] text-white">
                        Jami: {aiReport.summary.total}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Tayyor: {aiReport.summary.healthyCount}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300">
                        Ogohlantirish: {aiReport.summary.warningCount}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-[#E2D9F9] whitespace-pre-wrap leading-relaxed max-h-60 overflow-y-auto pr-1">
                    {aiReport.aiSummary}
                  </div>
                </div>
              )}

              <div className={`${CARD_CLS} overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#0B061C]/60 text-[#A798D1] uppercase text-[10px] tracking-wider border-b border-white/5">
                      <tr>
                        <th className="p-4">Mahsulot</th>
                        <th className="p-4">Kategoriya</th>
                        <th className="p-4">Narx</th>
                        <th className="p-4">Chegirma</th>
                        <th className="p-4">Ombor</th>
                        <th className="p-4">Reyting</th>
                        <th className="p-4 text-right">Amallar</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#8B2CF5]/5 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-10 h-10 rounded-xl object-cover bg-[#0B061C] border border-white/10"
                              />
                              <span className="font-bold text-white line-clamp-1 max-w-[210px]">
                                {p.name}
                              </span>
                            </div>
                          </td>
                          <td className="p-4 text-[#C4B5FD] whitespace-nowrap">{p.category}</td>
                          <td className="p-4 font-extrabold text-white whitespace-nowrap">
                            {formatPrice(p.price)}
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            {p.discountPercent ? (
                              <span className="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-300 text-[10px] font-bold">
                                -{p.discountPercent}%
                              </span>
                            ) : (
                              <span className="text-[#7C6BA8]">—</span>
                            )}
                          </td>
                          <td className="p-4 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                p.stock > 5
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                                  : 'bg-orange-500/15 text-orange-300 border border-orange-500/35'
                              }`}
                            >
                              {p.stock} dona
                            </span>
                          </td>
                          <td className="p-4 font-bold text-amber-400 whitespace-nowrap">
                            ★ {p.rating.toFixed(1)}
                          </td>
                          <td className="p-4 text-right whitespace-nowrap space-x-1">
                            <button
                              onClick={() => handleOpenEdit(p)}
                              className="p-2 rounded-lg bg-[#6C35FF]/15 text-[#C4B5FD] hover:bg-[#8B2CF5]/30 transition-colors"
                              title="Tahrirlash"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(p.id, p.name)}
                              className="p-2 rounded-lg bg-orange-500/15 text-orange-300 hover:bg-orange-500/30 transition-colors"
                              title="O‘chirish"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= 4. OTHER SUB-PAGES ================= */}
          {activeSection === 'users' && (
            <AdminUsersPage users={managedUsers} setUsers={setManagedUsers} showToast={showToast} />
          )}

          {activeSection === 'categories' && (
            <AdminCategoriesPage
              categories={categories}
              setCategories={setCategories}
              showToast={showToast}
            />
          )}

          {activeSection === 'videos' && (
            <AdminVideosPage videos={videos} setVideos={setVideos} showToast={showToast} />
          )}

          {activeSection === 'analytics' && <AdminAnalyticsPage />}

          {activeSection === 'settings' && <AdminSettingsPage showToast={showToast} />}

          {activeSection === 'notifications' && (
            <AdminNotificationsPage
              notifications={notifications}
              setNotifications={setNotifications}
              showToast={showToast}
            />
          )}

          {activeSection === 'help' && <AdminHelpPage />}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {isEditingModalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${CARD_CLS} w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-base font-extrabold text-white">
                {editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}
              </h3>
              <button
                onClick={() => setIsEditingModalOpen(false)}
                className="text-[#A798D1] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#C4B5FD] mb-1">Mahsulot nomi *</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Masalan: Samsung Galaxy S25"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#C4B5FD] mb-1">Kategoriya</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as CategoryType)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#C4B5FD] mb-1">Ombor soni</label>
                  <input
                    type="number"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#C4B5FD] mb-1">Sotuv narxi (so‘m) *</label>
                  <input
                    type="number"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder="1200000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#C4B5FD] mb-1">Asl narx (Chegirma uchun)</label>
                  <input
                    type="number"
                    value={formOriginalPrice}
                    onChange={(e) => setFormOriginalPrice(e.target.value)}
                    placeholder="1500000"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-[#C4B5FD]">Mahsulot rasmi</label>
                <input
                  type="text"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                />
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 text-[#D8CCF7] font-bold cursor-pointer hover:bg-[#8B2CF5]/30">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Rasm yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleUploadProductImage(f);
                    }}
                  />
                </label>
              </div>

              <div>
                <label className="block font-bold text-[#C4B5FD] mb-1">Tavsif</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Mahsulot haqida qisqacha ma’lumot..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B061C] border border-[#8B2CF5]/30 text-white"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditingModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-[#C4B5FD] font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white font-bold shadow-[0_0_18px_rgba(139,44,245,0.45)]"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${CARD_CLS} w-full max-w-lg p-6 space-y-4`}>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <h3 className="text-base font-extrabold text-white">
                  Buyurtma #{selectedOrder.id}
                </h3>
                <p className="text-[11px] text-[#A798D1]">{formatDate(selectedOrder.createdAt)}</p>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-[#A798D1] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#0B061C]/70 border border-white/5 space-y-1.5 text-xs">
              <p className="text-white font-bold">Mijoz: {selectedOrder.customerName}</p>
              <p className="text-[#C4B5FD]">Telefon: {selectedOrder.phone}</p>
              <p className="text-[#C4B5FD]">
                Manzil: {selectedOrder.city}, {selectedOrder.address}
              </p>
              <p className="text-[#C4B5FD]">To‘lov turi: {selectedOrder.paymentMethod}</p>
              {selectedOrder.note && <p className="text-[#A798D1]">Izoh: {selectedOrder.note}</p>}
            </div>

            <div className="space-y-2 max-h-52 overflow-y-auto">
              {selectedOrder.items.map((it, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#0B061C]/50 border border-white/5 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={it.productImage}
                      alt={it.productName}
                      className="w-9 h-9 rounded-lg object-cover"
                    />
                    <span className="text-white truncate">
                      {it.quantity}x {it.productName}
                    </span>
                  </div>
                  <span className="font-bold text-[#C4B5FD] whitespace-nowrap">
                    {formatPrice(it.price * it.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10">
              <span className="text-xs text-[#A798D1]">Jami summa</span>
              <span className="text-lg font-black text-emerald-300">
                {formatPrice(selectedOrder.total)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

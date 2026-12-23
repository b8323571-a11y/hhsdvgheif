import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Eye,
  EyeOff,
  Heart,
  KeyRound,
  Lock,
  LogOut,
  MapPin,
  Palette,
  Phone,
  Save,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User as UserIcon,
  Utensils,
  AlertCircle
} from 'lucide-react';
import { AuthPageMode, Order, Product } from '../types';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { api } from '../services/api';
import { formatDate, formatPrice } from '../utils/formatters';

interface AuthPagesProps {
  mode: AuthPageMode;
  onNavigate: (mode: AuthPageMode | null) => void;
  orders: Order[];
  allProducts: Product[];
  onOpenProductDetails: (product: Product) => void;
  openAdminModal: () => void;
}

const USERNAME_REGEX = /^[a-z0-9_.-]{3,32}$/;

function getPasswordStrength(password: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!password) return { score: 0, label: '', color: 'bg-slate-200 dark:bg-slate-800' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Za-z]/.test(password) && /\d/.test(password)) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

  if (score <= 1) return { score: 1, label: 'Kuchsiz', color: 'bg-rose-500' };
  if (score === 2) return { score: 2, label: 'O‘rtacha', color: 'bg-amber-500' };
  if (score === 3) return { score: 3, label: 'Yaxshi', color: 'bg-indigo-500' };
  return { score: 4, label: 'Juda kuchli', color: 'bg-emerald-500' };
}

export const AuthPages: React.FC<AuthPagesProps> = ({
  mode,
  onNavigate,
  orders,
  allProducts,
  onOpenProductDetails,
  openAdminModal
}) => {
  const { user, setAuthenticatedUser, logout, isAdmin } = useAuth();
  const { wishlist, wishlistCount } = useWishlist();
  const { showToast } = useToast();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Login form
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Register form (NO email; includes 3 favorite questions)
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regFavColor, setRegFavColor] = useState('');
  const [regFavFood, setRegFavFood] = useState('');
  const [regFavDrink, setRegFavDrink] = useState('');
  const [showRegPwd, setShowRegPwd] = useState(false);
  const [showRegConfirmPwd, setShowRegConfirmPwd] = useState(false);

  // Forgot password recovery form
  const [recUsername, setRecUsername] = useState('');
  const [recColor, setRecColor] = useState('');
  const [recFood, setRecFood] = useState('');
  const [recDrink, setRecDrink] = useState('');
  const [recoveredPassword, setRecoveredPassword] = useState<string | null>(null);
  const [copiedPwd, setCopiedPwd] = useState(false);

  // Profile state
  const [profileTab, setProfileTab] = useState<'info' | 'security' | 'orders' | 'wishlist'>('info');
  const [editName, setEditName] = useState(user?.name || '');
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [secColor, setSecColor] = useState('');
  const [secFood, setSecFood] = useState('');
  const [secDrink, setSecDrink] = useState('');
  const [showProfilePwds, setShowProfilePwds] = useState(false);

  useEffect(() => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (mode !== 'forgot-password') {
      setRecoveredPassword(null);
      setCopiedPwd(false);
    }
  }, [mode, profileTab]);

  useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditPhone(user.phone || '');
      setEditAddress(user.address || '');
    }
  }, [user]);

  useEffect(() => {
    if (user && mode !== 'profile') {
      onNavigate('profile');
    }
  }, [user, mode, onNavigate]);

  const validatePassword = (pwd: string): string | null => {
    if (pwd.length < 8) return 'Parol kamida 8 ta belgidan iborat bo‘lishi kerak';
    if (!/[A-Za-z]/.test(pwd) || !/\d/.test(pwd)) {
      return 'Parolda kamida 1 ta harf va 1 ta raqam bo‘lishi shart';
    }
    return null;
  };

  // ===== HANDLERS =====
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedName = regName.trim();
    const trimmedUsername = regUsername.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setErrorMsg('Iltimos, to‘liq ism-familiyangizni kiriting (kamida 2 ta belgi).');
      return;
    }
    if (!USERNAME_REGEX.test(trimmedUsername)) {
      setErrorMsg('Foydalanuvchi nomi (login) 3–32 ta belgi: faqat lotin harflari, raqamlar va _ . - bo‘lishi kerak.');
      return;
    }
    const pwdErr = validatePassword(regPassword);
    if (pwdErr) {
      setErrorMsg(pwdErr);
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Parol va tasdiqlash paroli bir-biriga mos kelmadi.');
      return;
    }
    if (regFavColor.trim().length < 2 || regFavFood.trim().length < 2 || regFavDrink.trim().length < 2) {
      setErrorMsg('Yoqtirgan rangingiz, taomingiz va ichimligingizni to‘liq kiriting (parolni tiklash uchun zarur).');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.register({
        fullName: trimmedName,
        username: trimmedUsername,
        password: regPassword,
        confirmPassword: regConfirmPassword,
        favoriteColor: regFavColor.trim(),
        favoriteFood: regFavFood.trim(),
        favoriteDrink: regFavDrink.trim(),
        rememberMe: true
      });

      setAuthenticatedUser(res.user);
      setRegPassword('');
      setRegConfirmPassword('');
      setRegFavColor('');
      setRegFavFood('');
      setRegFavDrink('');
      showToast('Ro‘yxatdan o‘tish muvaffaqiyatli yakunlandi!', 'success');
      onNavigate('profile');
    } catch (err: any) {
      const msg = err?.message || 'Ro‘yxatdan o‘tishda xatolik yuz berdi';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedUsername = loginUsername.trim().toLowerCase();
    if (!trimmedUsername) {
      setErrorMsg('Foydalanuvchi nomini kiriting.');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('Parolingizni kiriting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.login({
        username: trimmedUsername,
        password: loginPassword,
        rememberMe
      });
      setAuthenticatedUser(res.user);
      setLoginPassword('');
      showToast('Tizimga muvaffaqiyatli kirdingiz!', 'success');
      onNavigate(null);
    } catch (err: any) {
      const msg = err?.message || 'Foydalanuvchi nomi yoki parol noto‘g‘ri';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRecoverSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);
    setRecoveredPassword(null);
    setCopiedPwd(false);

    if (!recUsername.trim()) {
      setErrorMsg('Foydalanuvchi nomini (login) kiriting.');
      return;
    }
    if (!recColor.trim() || !recFood.trim() || !recDrink.trim()) {
      setErrorMsg('Yoqtirgan rangingiz, taomingiz va ichimligingizni kiriting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.recoverPassword({
        username: recUsername.trim().toLowerCase(),
        favoriteColor: recColor.trim(),
        favoriteFood: recFood.trim(),
        favoriteDrink: recDrink.trim()
      });
      setRecoveredPassword(res.password);
      setSuccessMsg(res.message);
      showToast('Javoblar tasdiqlandi! Parolingiz ko‘rsatildi.', 'success');
    } catch (err: any) {
      const msg = err?.message || 'Javoblar noto‘g‘ri';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyRecoveredPassword = async () => {
    if (!recoveredPassword) return;
    try {
      await navigator.clipboard.writeText(recoveredPassword);
      setCopiedPwd(true);
      showToast('Parol nusxalandi!', 'success');
      setTimeout(() => setCopiedPwd(false), 2500);
    } catch {
      showToast('Nusxalab bo‘lmadi, qo‘lda belgilab oling', 'info');
    }
  };

  const handleUpdateProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (editName.trim().length < 2) {
      setErrorMsg('Ism-familiya kamida 2 ta belgidan iborat bo‘lishi kerak.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.updateProfile({
        name: editName.trim(),
        phone: editPhone.trim(),
        address: editAddress.trim()
      });
      setAuthenticatedUser(res.user);
      setSuccessMsg('Profil ma’lumotlaringiz muvaffaqiyatli yangilandi!');
      showToast('Profil yangilandi', 'success');
    } catch (err: any) {
      const msg = err?.message || 'Profilni yangilashda xatolik';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!currentPassword) {
      setErrorMsg('Joriy parolni kiriting.');
      return;
    }
    const pwdErr = validatePassword(newPassword);
    if (pwdErr) {
      setErrorMsg(pwdErr);
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setErrorMsg('Yangi parollar bir-biriga mos kelmadi.');
      return;
    }
    if (secColor.trim().length < 2 || secFood.trim().length < 2 || secDrink.trim().length < 2) {
      setErrorMsg('Tiklash savollarini (yoqtirgan rang, taom, ichimlik) ham kiriting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.changePassword({
        currentPassword,
        newPassword,
        confirmPassword: confirmNewPassword,
        favoriteColor: secColor.trim(),
        favoriteFood: secFood.trim(),
        favoriteDrink: secDrink.trim()
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
      setSecColor('');
      setSecFood('');
      setSecDrink('');
      setSuccessMsg(res.message);
      showToast('Parolingiz o‘zgartirildi!', 'success');
    } catch (err: any) {
      const msg = err?.message || 'Parolni o‘zgartirishda xatolik';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast('Tizimdan muvaffaqiyatli chiqdingiz', 'info');
    onNavigate(null);
  };

  const wishlistedProducts = allProducts.filter((p) => wishlist.includes(p.id));
  const regStrength = getPasswordStrength(regPassword);
  const profilePwdStrength = getPasswordStrength(newPassword);

  // ================= PROFILE PAGE VIEW =================
  if (mode === 'profile' && user) {
    return (
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onNavigate(null)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111625] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-brand-500/50 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Do‘konga qaytish</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-500/30 text-rose-500 hover:bg-rose-500/10 text-xs font-bold transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Chiqish</span>
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-white dark:bg-[#111625] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#7000FF] via-brand-600 to-indigo-700 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-2xl font-black shadow-lg shrink-0">
                {user.name?.charAt(0)?.toUpperCase() || <UserIcon className="w-8 h-8" />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black">{user.name}</h1>
                  {isAdmin && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-100 text-[11px] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Admin
                    </span>
                  )}
                </div>
                {user.username && (
                  <p className="text-sm text-indigo-100 mt-1 flex items-center gap-1.5 font-semibold">
                    <AtSign className="w-3.5 h-3.5" />
                    <span>{user.username}</span>
                  </p>
                )}
                {user.phone && (
                  <p className="text-xs text-indigo-200 mt-0.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{user.phone}</span>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6">
            {[
              { id: 'info', label: 'Shaxsiy ma’lumotlar', icon: UserIcon },
              { id: 'security', label: 'Parol va xavfsizlik', icon: Lock },
              { id: 'orders', label: `Buyurtmalar (${orders.length})`, icon: ShoppingBag },
              { id: 'wishlist', label: `Sevimlilar (${wishlistCount})`, icon: Heart }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setProfileTab(id as any)}
                className={`flex items-center gap-2 py-4 px-4 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-all ${
                  profileTab === id
                    ? 'border-[#7000FF] text-[#7000FF] dark:text-purple-400'
                    : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="p-6 sm:p-8">
            {errorMsg && (
              <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-semibold flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="mb-5 p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {profileTab === 'info' && (
              <form onSubmit={handleUpdateProfileSubmit} className="max-w-xl space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Foydalanuvchi nomi (login)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      disabled
                      value={user.username || user.email || ''}
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-sm text-slate-500 dark:text-slate-400 cursor-not-allowed"
                    />
                    <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    To‘liq ism-familiya *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Ismingiz va familiyangiz"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Telefon raqami
                  </label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="+998 90 123 45 67"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Yetkazib berish manzili
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={editAddress}
                      onChange={(e) => setEditAddress(e.target.value)}
                      placeholder="Shahar, tuman, ko‘cha va uy raqami"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7000FF] to-brand-600 hover:from-[#5f00da] hover:to-brand-500 text-white font-extrabold text-sm shadow-lg shadow-[#7000FF]/25 active:scale-[0.99] transition-all inline-flex items-center gap-2 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{submitting ? 'Saqlanmoqda...' : 'O‘zgarishlarni saqlash'}</span>
                </button>
              </form>
            )}

            {profileTab === 'security' && (
              <form onSubmit={handleChangePasswordSubmit} className="max-w-xl space-y-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Joriy parol *
                  </label>
                  <div className="relative">
                    <input
                      type={showProfilePwds ? 'text' : 'password'}
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Amaldagi parolingiz"
                      className="w-full pl-10 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowProfilePwds(!showProfilePwds)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showProfilePwds ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Yangi parol *
                  </label>
                  <div className="relative">
                    <input
                      type={showProfilePwds ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Kamida 8 ta belgi (harf va raqam)"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                  {newPassword && (
                    <div className="space-y-1 pt-1">
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-all ${
                              profilePwdStrength.score >= step
                                ? profilePwdStrength.color
                                : 'bg-slate-200 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Parol kuchi: <b>{profilePwdStrength.label}</b>
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Yangi parolni tasdiqlang *
                  </label>
                  <div className="relative">
                    <input
                      type={showProfilePwds ? 'text' : 'password'}
                      required
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Yangi parolni qayta kiriting"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-3">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Parolni tiklash savollari (yangi parol bilan bog‘lanadi):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      value={secColor}
                      onChange={(e) => setSecColor(e.target.value)}
                      placeholder="Yoqtirgan rangingiz *"
                      className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      required
                      value={secFood}
                      onChange={(e) => setSecFood(e.target.value)}
                      placeholder="Yoqtirgan taomingiz *"
                      className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                    />
                    <input
                      type="text"
                      required
                      value={secDrink}
                      onChange={(e) => setSecDrink(e.target.value)}
                      placeholder="Yoqtirgan ichimligingiz *"
                      className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7000FF] to-brand-600 hover:from-[#5f00da] hover:to-brand-500 text-white font-extrabold text-sm shadow-lg shadow-[#7000FF]/25 active:scale-[0.99] transition-all inline-flex items-center gap-2 disabled:opacity-50"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{submitting ? 'Yangilanmoqda...' : 'Parolni o‘zgartirish'}</span>
                </button>
              </form>
            )}

            {profileTab === 'orders' && (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {orders.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 text-sm">
                    Hozircha buyurtmalar mavjud emas.
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-200 dark:border-slate-800">
                        <span className="font-mono font-bold text-slate-900 dark:text-white">#{order.id}</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            order.status === 'Yetkazib berildi'
                              ? 'bg-emerald-500/10 text-emerald-500'
                              : order.status === 'Yetkazilmoqda'
                              ? 'bg-[#7000FF]/15 text-[#7000FF] dark:text-purple-400'
                              : 'bg-amber-500/10 text-amber-500'
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {order.items.map((it, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs">
                            <span className="text-slate-600 dark:text-slate-300 truncate max-w-[240px]">
                              {it.quantity}x {it.productName}
                            </span>
                            <span className="font-semibold text-slate-900 dark:text-white">
                              {formatPrice(it.price * it.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                        <span className="text-slate-400">{formatDate(order.createdAt)}</span>
                        <span className="font-extrabold text-sm text-[#7000FF] dark:text-purple-400">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {profileTab === 'wishlist' && (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {wishlistedProducts.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 text-sm">
                    Sevimlilar ro‘yxati hozircha bo‘sh.
                  </div>
                ) : (
                  wishlistedProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onNavigate(null);
                        onOpenProductDetails(p);
                      }}
                      className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-[#7000FF]/50 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate max-w-[220px]">
                            {p.name}
                          </h4>
                          <p className="text-xs text-[#7000FF] dark:text-purple-400 font-bold">
                            {formatPrice(p.price)}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-[#7000FF] dark:text-purple-400 font-semibold">
                        Ko‘rish →
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ================= GUEST AUTH PAGES (LOGIN / REGISTER / FORGOT PASSWORD) =================
  return (
    <section className="relative min-h-[calc(100vh-140px)] flex items-center justify-center px-4 py-10 sm:py-14 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full bg-gradient-to-tr from-[#7000FF]/20 via-brand-500/15 to-purple-500/20 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => onNavigate(null)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/80 dark:bg-[#111625]/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#7000FF]/50 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Do‘konga qaytish</span>
          </button>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#7000FF]/10 border border-[#7000FF]/25 text-[#7000FF] dark:text-purple-300 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Himoyalangan ulanish</span>
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 dark:bg-[#111625]/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/90 shadow-2xl overflow-hidden transition-all duration-300">
          <div className="px-6 pt-7 pb-5 border-b border-slate-200/70 dark:border-slate-800/80 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7000FF] to-brand-600 flex items-center justify-center text-white shadow-lg shadow-[#7000FF]/30 shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
                {mode === 'login' && 'Hisobga kirish'}
                {mode === 'register' && 'Ro‘yxatdan o‘tish'}
                {mode === 'forgot-password' && 'Parolni unutdingizmi?'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {mode === 'login' && 'AuraMarket AI hisobingizga login va parol bilan kiring'}
                {mode === 'register' && 'Emailsiz tez va xavfsiz ro‘yxatdan o‘ting'}
                {mode === 'forgot-password' && 'Maxfiy savollarga javob berib parolingizni ko‘ring'}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-7 space-y-5">
            {(mode === 'login' || mode === 'register') && (
              <div className="grid grid-cols-2 rounded-2xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className={`py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'login'
                      ? 'bg-white dark:bg-slate-800 text-[#7000FF] dark:text-purple-300 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Kirish
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('register')}
                  className={`py-2.5 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'register'
                      ? 'bg-white dark:bg-slate-800 text-[#7000FF] dark:text-purple-300 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                >
                  Ro‘yxatdan o‘tish
                </button>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-semibold flex items-start gap-2.5 animate-fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs font-semibold flex items-start gap-2.5 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* ===== VIEW 1: LOGIN ===== */}
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Foydalanuvchi nomi (login) *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      placeholder="masalan: sardor99"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40 transition-all"
                    />
                    <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Parol *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setRecUsername(loginUsername);
                        onNavigate('forgot-password');
                      }}
                      className="text-xs font-bold text-[#7000FF] dark:text-purple-400 hover:underline"
                    >
                      Parolni unutdingizmi?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showLoginPwd ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40 transition-all"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowLoginPwd(!showLoginPwd)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showLoginPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#7000FF] focus:ring-[#7000FF]"
                  />
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Meni eslab qolish (30 kun davomida tizimda qolish)
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7000FF] to-brand-600 hover:from-[#5f00da] hover:to-brand-500 text-white font-extrabold text-sm shadow-xl shadow-[#7000FF]/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Tizimga kirish</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* ===== VIEW 2: REGISTER (NO EMAIL, WITH 3 FAVORITE QUESTIONS) ===== */}
            {mode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    To‘liq ism-familiya *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Masalan: Sardorbek Alimov"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Foydalanuvchi nomi (login) *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      autoComplete="username"
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      placeholder="masalan: sardor99"
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Parol *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegPwd ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Kamida 8 ta belgi (harf va raqam)"
                      className="w-full pl-10 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowRegPwd(!showRegPwd)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showRegPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {regPassword && (
                    <div className="space-y-1 pt-1">
                      <div className="grid grid-cols-4 gap-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`h-1.5 rounded-full transition-all ${
                              regStrength.score >= step
                                ? regStrength.color
                                : 'bg-slate-200 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Parol kuchi: <b>{regStrength.label}</b>
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Parolni tasdiqlang *
                  </label>
                  <div className="relative">
                    <input
                      type={showRegConfirmPwd ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="Parolni qayta kiriting"
                      className="w-full pl-10 pr-11 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button
                      type="button"
                      onClick={() => setShowRegConfirmPwd(!showRegConfirmPwd)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showRegConfirmPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* 3 Security Questions for Password Recovery */}
                <div className="p-4 rounded-2xl bg-brand-500/5 border border-brand-500/20 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#7000FF] dark:text-purple-300">
                    <KeyRound className="w-4 h-4" />
                    <span>Parolni unutganda tiklash savollari *</span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regFavColor}
                      onChange={(e) => setRegFavColor(e.target.value)}
                      placeholder="Yoqtirgan rangingiz (masalan: Ko‘k)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Palette className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regFavFood}
                      onChange={(e) => setRegFavFood(e.target.value)}
                      placeholder="Yoqtirgan taomingiz (masalan: Osh)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Utensils className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={regFavDrink}
                      onChange={(e) => setRegFavDrink(e.target.value)}
                      placeholder="Yoqtirgan ichimligingiz (masalan: Choy)"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                    />
                    <Coffee className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7000FF] to-brand-600 hover:from-[#5f00da] hover:to-brand-500 text-white font-extrabold text-sm shadow-xl shadow-[#7000FF]/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Ro‘yxatdan o‘tish</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* ===== VIEW 3: FORGOT PASSWORD (3 FAVORITE QUESTIONS -> SHOW PASSWORD) ===== */}
            {mode === 'forgot-password' && (
              <div className="space-y-4">
                <form onSubmit={handleRecoverSubmit} className="space-y-4">
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Foydalanuvchi nomingizni hamda ro‘yxatdan o‘tishda kiritgan 3 ta javobingizni kiriting — parolingiz darhol ko‘rsatiladi.
                  </p>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Foydalanuvchi nomi (login) *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={recUsername}
                        onChange={(e) => setRecUsername(e.target.value)}
                        placeholder="masalan: sardor99"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                      />
                      <AtSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Yoqtirgan rangingiz *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={recColor}
                        onChange={(e) => setRecColor(e.target.value)}
                        placeholder="Yoqtirgan rangingizni kiriting"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                      />
                      <Palette className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Yoqtirgan taomingiz *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={recFood}
                        onChange={(e) => setRecFood(e.target.value)}
                        placeholder="Yoqtirgan taomingizni kiriting"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                      />
                      <Utensils className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Yoqtirgan ichimligingiz *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        value={recDrink}
                        onChange={(e) => setRecDrink(e.target.value)}
                        placeholder="Yoqtirgan ichimligingizni kiriting"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7000FF]/40"
                      />
                      <Coffee className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#7000FF] to-brand-600 text-white font-extrabold text-sm shadow-xl shadow-[#7000FF]/30 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <KeyRound className="w-4 h-4" />
                        <span>Parolni ko‘rsatish</span>
                      </>
                    )}
                  </button>
                </form>

                {recoveredPassword && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border-2 border-emerald-500/40 space-y-3 animate-fade-in">
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      Sizning parolingiz:
                    </p>
                    <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-emerald-500/30">
                      <code className="text-base font-black tracking-wide text-slate-900 dark:text-white break-all">
                        {recoveredPassword}
                      </code>
                      <button
                        type="button"
                        onClick={handleCopyRecoveredPassword}
                        className="p-2 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/25 shrink-0"
                        title="Nusxalash"
                      >
                        {copiedPwd ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginUsername(recUsername);
                        setLoginPassword(recoveredPassword);
                        onNavigate('login');
                      }}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-all"
                    >
                      Shu parol bilan kirish sahifasiga o‘tish →
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="w-full py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs transition-all"
                >
                  ← Kirish sahifasiga qaytish
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

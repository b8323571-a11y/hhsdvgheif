import React, { useState } from 'react';
import {
  AlertCircle,
  Ban,
  Bell,
  Check,
  CheckCircle2,
  Edit2,
  Eye,
  EyeOff,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  Lock,
  Mail,
  MessageSquare,
  Phone,
  Play,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  Video,
  X
} from 'lucide-react';
import {
  AdminCategoryItem,
  AdminNotificationItem,
  AdminUserItem,
  AdminVideoItem,
  ORDER_STATUS_SLICES,
  SALES_DATA,
  TimeFilter
} from './adminData';
import { OrderStatusDonut, SalesAnalyticsChart } from './AdminCharts';
import { api } from '../../services/api';
import { formatPrice } from '../../utils/formatters';

const CARD_CLS = 'rounded-2xl admin-neu-card';
const INPUT_CLS =
  'w-full px-3.5 py-2.5 rounded-xl admin-neu-inset text-sm text-white placeholder-[#7C6BA8] focus:outline-none focus:border-[#8B2CF5] focus:ring-2 focus:ring-[#8B2CF5]/30 transition-all';

// Helper to read uploaded image/video file as data URL preview
function readFileAsDataUrl(file: File, onLoad: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') onLoad(reader.result);
  };
  reader.readAsDataURL(file);
}

// ================= 1. USERS PAGE =================
interface UsersPageProps {
  users: AdminUserItem[];
  setUsers: React.Dispatch<React.SetStateAction<AdminUserItem[]>>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminUsersPage: React.FC<UsersPageProps> = ({ users, setUsers, showToast }) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'online' | 'blocked'>('all');
  const [editing, setEditing] = useState<AdminUserItem | null>(null);
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');

  const filtered = users.filter((u) => {
    const q = search.toLowerCase();
    const matchQ =
      u.name.toLowerCase().includes(q) ||
      u.username.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q);
    if (!matchQ) return false;
    if (filter === 'online') return u.online && !u.blocked;
    if (filter === 'blocked') return u.blocked;
    return true;
  });

  const openEdit = (u: AdminUserItem) => {
    setEditing(u);
    setFormName(u.name);
    setFormPhone(u.phone);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !formName.trim()) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === editing.id ? { ...u, name: formName.trim(), phone: formPhone.trim() } : u
      )
    );
    showToast('Foydalanuvchi ma’lumotlari yangilandi', 'success');
    setEditing(null);
  };

  const toggleBlock = (u: AdminUserItem) => {
    setUsers((prev) =>
      prev.map((item) => (item.id === u.id ? { ...item, blocked: !item.blocked } : item))
    );
    showToast(
      u.blocked ? `${u.name} akkaunti blokdan chiqarildi` : `${u.name} akkaunti bloklandi`,
      u.blocked ? 'success' : 'info'
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Foydalanuvchilar</h2>
          <p className="text-xs text-[#A798D1]">Ro‘yxatdan o‘tgan foydalanuvchilarni boshqarish</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Foydalanuvchi qidirish..."
              className="pl-9 pr-3 py-2 rounded-xl bg-[#160B35] border border-[#8B2CF5]/25 text-xs text-white placeholder-[#7C6BA8] focus:outline-none focus:border-[#8B2CF5] w-56"
            />
            <Search className="w-3.5 h-3.5 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
          {(['all', 'online', 'blocked'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white shadow-[0_0_16px_rgba(139,44,245,0.45)]'
                  : 'bg-[#160B35] border border-white/10 text-[#B9A7E6] hover:border-[#8B2CF5]/40'
              }`}
            >
              {f === 'all' ? 'Barchasi' : f === 'online' ? 'Onlayn' : 'Bloklangan'}
            </button>
          ))}
        </div>
      </div>

      <div className={`${CARD_CLS} overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B061C]/60 text-[#A798D1] uppercase text-[10px] tracking-wider border-b border-white/5">
              <tr>
                <th className="p-4">Foydalanuvchi</th>
                <th className="p-4">Telefon</th>
                <th className="p-4">Buyurtmalar</th>
                <th className="p-4">Jami xarid</th>
                <th className="p-4">Holat</th>
                <th className="p-4">Qo‘shilgan</th>
                <th className="p-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-[#8B2CF5]/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="w-10 h-10 rounded-full object-cover border border-[#8B2CF5]/40"
                        />
                        <span
                          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#160B35] ${
                            u.blocked ? 'bg-orange-500' : u.online ? 'bg-emerald-400' : 'bg-slate-500'
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-bold text-white">{u.name}</p>
                        <p className="text-[11px] text-[#A798D1]">@{u.username}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-[#D8CCF7] whitespace-nowrap">{u.phone}</td>
                  <td className="p-4 font-bold text-white">{u.ordersCount} ta</td>
                  <td className="p-4 font-bold text-emerald-300 whitespace-nowrap">
                    {formatPrice(u.totalSpent)}
                  </td>
                  <td className="p-4">
                    {u.blocked ? (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-orange-500/20 text-orange-300 border border-orange-500/40">
                        Bloklangan
                      </span>
                    ) : u.online ? (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                        Onlayn
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                        {u.lastActive}
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-[#A798D1] whitespace-nowrap">{u.joinedAt}</td>
                  <td className="p-4 text-right whitespace-nowrap space-x-1.5">
                    <button
                      onClick={() => openEdit(u)}
                      className="p-2 rounded-lg bg-[#6C35FF]/15 text-[#C4B5FD] hover:bg-[#8B2CF5]/30 transition-colors"
                      title="Tahrirlash"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleBlock(u)}
                      className={`p-2 rounded-lg transition-colors ${
                        u.blocked
                          ? 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/30'
                          : 'bg-orange-500/15 text-orange-300 hover:bg-orange-500/30'
                      }`}
                      title={u.blocked ? 'Blokdan chiqarish' : 'Bloklash'}
                    >
                      {u.blocked ? <UserCheck className="w-3.5 h-3.5" /> : <Ban className="w-3.5 h-3.5" />}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${CARD_CLS} w-full max-w-md p-6 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">Foydalanuvchini tahrirlash</h3>
              <button onClick={() => setEditing(null)} className="text-[#A798D1] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveEdit} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">To‘liq ism</label>
                <input
                  className={INPUT_CLS}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Telefon raqami</label>
                <input
                  className={INPUT_CLS}
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-[#C4B5FD] text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-bold shadow-[0_0_16px_rgba(139,44,245,0.45)]"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ================= 2. CATEGORIES PAGE =================
interface CategoriesPageProps {
  categories: AdminCategoryItem[];
  setCategories: React.Dispatch<React.SetStateAction<AdminCategoryItem[]>>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminCategoriesPage: React.FC<CategoriesPageProps> = ({
  categories,
  setCategories,
  showToast
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCategoryItem | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const openCreate = () => {
    setEditing(null);
    setName('');
    setDescription('');
    setImage('https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&q=80');
    setModalOpen(true);
  };

  const openEdit = (cat: AdminCategoryItem) => {
    setEditing(cat);
    setName(cat.name);
    setDescription(cat.description);
    setImage(cat.image);
    setModalOpen(true);
  };

  const saveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (editing) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editing.id ? { ...c, name: name.trim(), description: description.trim(), image } : c
        )
      );
      showToast('Kategoriya yangilandi', 'success');
    } else {
      setCategories((prev) => [
        {
          id: 'cat-' + Date.now(),
          name: name.trim(),
          description: description.trim(),
          image: image || 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400&q=80',
          productCount: 0
        },
        ...prev
      ]);
      showToast('Yangi kategoriya yaratildi', 'success');
    }
    setModalOpen(false);
  };

  const deleteCategory = (cat: AdminCategoryItem) => {
    if (window.confirm(`«${cat.name}» kategoriyasini o‘chirmoqchimisiz?`)) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      showToast('Kategoriya o‘chirildi', 'info');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Kategoriyalar</h2>
          <p className="text-xs text-[#A798D1]">Do‘kon bo‘limlari va kategoriya rasmlarini boshqarish</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-[0_0_20px_rgba(139,44,245,0.45)] hover:opacity-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Kategoriya qo‘shish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className={`${CARD_CLS} overflow-hidden group hover:border-[#8B2CF5]/50 transition-all`}>
            <div className="relative h-36 overflow-hidden bg-[#0B061C]">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B061C] via-transparent to-transparent" />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#160B35]/90 border border-[#8B2CF5]/40 text-[10px] font-bold text-[#D8CCF7]">
                {cat.productCount} ta mahsulot
              </span>
            </div>
            <div className="p-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-white">{cat.name}</h3>
                <p className="text-xs text-[#A798D1] mt-1 line-clamp-2">{cat.description}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => openEdit(cat)}
                  className="p-2 rounded-lg bg-[#6C35FF]/15 text-[#C4B5FD] hover:bg-[#8B2CF5]/30"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deleteCategory(cat)}
                  className="p-2 rounded-lg bg-orange-500/15 text-orange-300 hover:bg-orange-500/30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${CARD_CLS} w-full max-w-md p-6 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                {editing ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-[#A798D1] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveCategory} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Nomi *</label>
                <input className={INPUT_CLS} value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Tavsif</label>
                <textarea
                  rows={2}
                  className={INPUT_CLS}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#C4B5FD] block">Rasm URL yoki yuklash</label>
                <input
                  className={INPUT_CLS}
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://..."
                />
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#8B2CF5]/15 border border-[#8B2CF5]/30 text-xs font-bold text-[#D8CCF7] cursor-pointer hover:bg-[#8B2CF5]/25">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Kompyuterdan rasm yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) readFileAsDataUrl(f, setImage);
                    }}
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 text-[#C4B5FD] text-xs font-bold">
                  Bekor qilish
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-bold">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ================= 3. VIDEOS PAGE =================
interface VideosPageProps {
  videos: AdminVideoItem[];
  setVideos: React.Dispatch<React.SetStateAction<AdminVideoItem[]>>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminVideosPage: React.FC<VideosPageProps> = ({ videos, setVideos, showToast }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminVideoItem | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('04:30');
  const [thumbnail, setThumbnail] = useState('');
  const [videoUrl, setVideoUrl] = useState('');

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setDescription('');
    setDuration('04:30');
    setThumbnail('https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=80');
    setVideoUrl('');
    setModalOpen(true);
  };

  const openEdit = (v: AdminVideoItem) => {
    setEditing(v);
    setTitle(v.title);
    setDescription(v.description);
    setDuration(v.duration);
    setThumbnail(v.thumbnail);
    setVideoUrl(v.videoUrl);
    setModalOpen(true);
  };

  const saveVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editing) {
      setVideos((prev) =>
        prev.map((v) =>
          v.id === editing.id
            ? { ...v, title: title.trim(), description: description.trim(), duration, thumbnail, videoUrl }
            : v
        )
      );
      showToast('Video ma’lumotlari yangilandi', 'success');
    } else {
      setVideos((prev) => [
        {
          id: 'vid-' + Date.now(),
          title: title.trim(),
          description: description.trim(),
          duration: duration || '03:00',
          views: 0,
          thumbnail: thumbnail || 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=80',
          videoUrl,
          createdAt: new Date().toLocaleDateString('ru-RU')
        },
        ...prev
      ]);
      showToast('Yangi video qo‘shildi', 'success');
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Videolar</h2>
          <p className="text-xs text-[#A798D1]">Mahsulot sharhlari va promo videolarni boshqarish</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-[0_0_20px_rgba(139,44,245,0.45)]"
        >
          <Video className="w-4 h-4" />
          <span>Video yuklash</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {videos.map((v) => (
          <div key={v.id} className={`${CARD_CLS} overflow-hidden group`}>
            <div className="relative h-44 bg-[#0B061C] overflow-hidden">
              <img
                src={v.thumbnail}
                alt={v.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#8B2CF5]/90 border border-white/30 flex items-center justify-center text-white shadow-[0_0_24px_rgba(139,44,245,0.75)]">
                  <Play className="w-5 h-5 fill-white ml-0.5" />
                </span>
              </div>
              <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-bold text-white">
                {v.duration}
              </span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-sm font-extrabold text-white line-clamp-1">{v.title}</h3>
                <p className="text-xs text-[#A798D1] mt-1 line-clamp-2">{v.description}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] text-[#A798D1]">
                <span>{v.views.toLocaleString()} ko‘rish • {v.createdAt}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEdit(v)}
                    className="p-1.5 rounded-lg bg-[#6C35FF]/15 text-[#C4B5FD] hover:bg-[#8B2CF5]/30"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setVideos((prev) => prev.filter((item) => item.id !== v.id));
                      showToast('Video o‘chirildi', 'info');
                    }}
                    className="p-1.5 rounded-lg bg-orange-500/15 text-orange-300 hover:bg-orange-500/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${CARD_CLS} w-full max-w-md p-6 space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                {editing ? 'Videoni tahrirlash' : 'Yangi video qo‘shish'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-[#A798D1] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={saveVideo} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Sarlavha *</label>
                <input className={INPUT_CLS} value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div>
                <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Tavsif</label>
                <textarea rows={2} className={INPUT_CLS} value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Davomiyligi</label>
                  <input className={INPUT_CLS} value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="05:20" />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Video havola</label>
                  <input className={INPUT_CLS} value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} placeholder="https://..." />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#C4B5FD] block">Muqova (Thumbnail)</label>
                <input className={INPUT_CLS} value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
                <div className="flex flex-wrap gap-2">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#8B2CF5]/15 border border-[#8B2CF5]/30 text-[11px] font-bold text-[#D8CCF7] cursor-pointer">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Muqova yuklash</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) readFileAsDataUrl(f, setThumbnail);
                      }}
                    />
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#6C35FF]/15 border border-[#6C35FF]/30 text-[11px] font-bold text-[#D8CCF7] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Video fayl tanlash</span>
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) setVideoUrl(f.name);
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-white/5 text-[#C4B5FD] text-xs font-bold">
                  Bekor qilish
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-bold">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// ================= 4. EXTENDED ANALYTICS PAGE =================
export const AdminAnalyticsPage: React.FC = () => {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7 kun');
  const activeSeries = SALES_DATA[timeFilter];
  const totalRevenue = activeSeries.reduce((s, p) => s + p.revenue, 0);
  const totalOrders = activeSeries.reduce((s, p) => s + p.orders, 0);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-white">Statistika va Tahlil</h2>
        <p className="text-xs text-[#A798D1]">Savdo o‘sishi, konversiya va buyurtmalar taqsimoti</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className={`${CARD_CLS} p-5`}>
          <p className="text-xs text-[#A798D1]">Davr bo‘yicha daromad</p>
          <p className="text-2xl font-black text-white mt-1">{totalRevenue.toFixed(1)} mln so‘m</p>
          <span className="text-[11px] font-bold text-emerald-400">+19.4% o‘sish</span>
        </div>
        <div className={`${CARD_CLS} p-5`}>
          <p className="text-xs text-[#A798D1]">Davr bo‘yicha buyurtmalar</p>
          <p className="text-2xl font-black text-white mt-1">{totalOrders.toLocaleString()} ta</p>
          <span className="text-[11px] font-bold text-[#C084FC]">O‘rtacha chek: 790 000 so‘m</span>
        </div>
        <div className={`${CARD_CLS} p-5`}>
          <p className="text-xs text-[#A798D1]">Konversiya darajasi</p>
          <p className="text-2xl font-black text-white mt-1">4.8%</p>
          <span className="text-[11px] font-bold text-blue-400">+0.9% o‘tgan davrga nisbatan</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className={`${CARD_CLS} p-6 xl:col-span-2 space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-extrabold text-white">Savdo statistikasi</h3>
            <div className="flex items-center gap-1.5 bg-[#0B061C] p-1 rounded-xl border border-white/5">
              {(['7 kun', '30 kun', '90 kun', '1 yil'] as TimeFilter[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeFilter(tf)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    timeFilter === tf
                      ? 'bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white shadow-[0_0_12px_rgba(139,44,245,0.45)]'
                      : 'text-[#A798D1] hover:text-white'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <SalesAnalyticsChart data={activeSeries} />
        </div>

        <div className={`${CARD_CLS} p-6 space-y-4`}>
          <h3 className="text-base font-extrabold text-white">Buyurtmalar holati</h3>
          <OrderStatusDonut slices={ORDER_STATUS_SLICES} />
        </div>
      </div>
    </div>
  );
};

// ================= 5. SETTINGS PAGE (Includes Real Admin Password Change!) =================
interface SettingsPageProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminSettingsPage: React.FC<SettingsPageProps> = ({ showToast }) => {
  const [siteName, setSiteName] = useState('Auram Market');
  const [sitePhone, setSitePhone] = useState('+998 70 038 08 15');
  const [siteDesc, setSiteDesc] = useState('Zamonaviy sun’iy intellekt bilan boyitilgan onlayn savdo platformasi.');
  const [logoPreview, setLogoPreview] = useState('');
  const [adminName, setAdminName] = useState('Admin');
  const [adminRole] = useState('Super Admin');
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifUsers, setNotifUsers] = useState(true);
  const [notifStock, setNotifStock] = useState(true);

  // Real Admin Password Change states
  const [curAdminPwd, setCurAdminPwd] = useState('');
  const [newAdminPwd, setNewAdminPwd] = useState('');
  const [confirmAdminPwd, setConfirmAdminPwd] = useState('');
  const [showPwds, setShowPwds] = useState(false);
  const [pwdMsg, setPwdMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);
  const [changingPwd, setChangingPwd] = useState(false);

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Sayt va profil sozlamalari saqlandi!', 'success');
  };

  const handleChangeAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdMsg(null);
    if (newAdminPwd.length < 6) {
      setPwdMsg({ type: 'error', text: 'Yangi admin paroli kamida 6 ta belgidan iborat bo‘lishi kerak' });
      return;
    }
    if (newAdminPwd !== confirmAdminPwd) {
      setPwdMsg({ type: 'error', text: 'Yangi parollar bir-biriga mos kelmadi' });
      return;
    }
    setChangingPwd(true);
    try {
      const res = await api.adminChangePassword({
        currentPassword: curAdminPwd,
        newPassword: newAdminPwd,
        confirmPassword: confirmAdminPwd
      });
      setCurAdminPwd('');
      setNewAdminPwd('');
      setConfirmAdminPwd('');
      setPwdMsg({ type: 'success', text: res.message });
      showToast('Admin paroli muvaffaqiyatli o‘zgartirildi!', 'success');
    } catch (err: any) {
      const msg = err?.message || 'Parolni o‘zgartirishda xatolik';
      setPwdMsg({ type: 'error', text: msg });
      showToast(msg, 'error');
    } finally {
      setChangingPwd(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-white">Sozlamalar</h2>
        <p className="text-xs text-[#A798D1]">Sayt ma’lumotlari, logotip, profil va xavfsizlik sozlamalari</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* General & Logo */}
        <form onSubmit={handleSaveGeneral} className={`${CARD_CLS} p-6 space-y-4`}>
          <h3 className="text-base font-extrabold text-white">Sayt ma’lumotlari va logotip</h3>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#8B2CF5] to-[#6C35FF] flex items-center justify-center overflow-hidden shadow-[0_0_24px_rgba(139,44,245,0.4)] shrink-0">
              {logoPreview ? (
                <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xl font-black text-white">AM</span>
              )}
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-white">Platforma logotipi</p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 text-[11px] font-bold text-[#D8CCF7] cursor-pointer hover:bg-[#8B2CF5]/30">
                <Upload className="w-3.5 h-3.5" />
                <span>Logotip yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) readFileAsDataUrl(f, setLogoPreview);
                  }}
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Sayt nomi</label>
              <input className={INPUT_CLS} value={siteName} onChange={(e) => setSiteName(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Aloqa telefoni</label>
              <input className={INPUT_CLS} value={sitePhone} onChange={(e) => setSitePhone(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Qisqa tavsif</label>
            <textarea rows={2} className={INPUT_CLS} value={siteDesc} onChange={(e) => setSiteDesc(e.target.value)} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div>
              <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Admin ismi</label>
              <input className={INPUT_CLS} value={adminName} onChange={(e) => setAdminName(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Lavozim</label>
              <input className={`${INPUT_CLS} opacity-70 cursor-not-allowed`} value={adminRole} disabled />
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <p className="text-xs font-bold text-[#C4B5FD]">Bildirishnoma sozlamalari</p>
            {[
              { label: 'Yangi buyurtmalar haqida xabar', checked: notifOrders, set: setNotifOrders },
              { label: 'Yangi foydalanuvchilar ro‘yxati', checked: notifUsers, set: setNotifUsers },
              { label: 'Ombor zaxirasi kamayganda', checked: notifStock, set: setNotifStock }
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#0B061C]/70 border border-white/5 cursor-pointer">
                <span className="text-xs text-[#E2D9F9]">{item.label}</span>
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={(e) => item.set(e.target.checked)}
                  className="w-4 h-4 accent-[#8B2CF5]"
                />
              </label>
            ))}
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-[0_0_20px_rgba(139,44,245,0.45)]"
          >
            <Save className="w-4 h-4" />
            <span>Sozlamalarni saqlash</span>
          </button>
        </form>

        {/* Security / REAL Admin Password Change */}
        <form onSubmit={handleChangeAdminPassword} className={`${CARD_CLS} p-6 space-y-4 h-fit`}>
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 flex items-center justify-center text-[#C084FC]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">Xavfsizlik va parol</h3>
              <p className="text-xs text-[#A798D1]">Admin panel kirish parolini o‘zgartirish</p>
            </div>
          </div>

          {pwdMsg && (
            <div
              className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                pwdMsg.type === 'error'
                  ? 'bg-orange-500/15 border-orange-500/40 text-orange-300'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              }`}
            >
              {pwdMsg.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{pwdMsg.text}</span>
            </div>
          )}

          <div>
            <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Joriy admin paroli *</label>
            <div className="relative">
              <input
                type={showPwds ? 'text' : 'password'}
                required
                value={curAdminPwd}
                onChange={(e) => setCurAdminPwd(e.target.value)}
                placeholder="Amaldagi parol"
                className={`${INPUT_CLS} pl-10 pr-10`}
              />
              <KeyRound className="w-4 h-4 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
              <button
                type="button"
                onClick={() => setShowPwds(!showPwds)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A798D1] hover:text-white"
              >
                {showPwds ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Yangi admin paroli *</label>
            <div className="relative">
              <input
                type={showPwds ? 'text' : 'password'}
                required
                value={newAdminPwd}
                onChange={(e) => setNewAdminPwd(e.target.value)}
                placeholder="Kamida 6 ta belgi"
                className={`${INPUT_CLS} pl-10`}
              />
              <Lock className="w-4 h-4 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-[#C4B5FD] mb-1 block">Yangi parolni tasdiqlang *</label>
            <div className="relative">
              <input
                type={showPwds ? 'text' : 'password'}
                required
                value={confirmAdminPwd}
                onChange={(e) => setConfirmAdminPwd(e.target.value)}
                placeholder="Yangi parolni qayta kiriting"
                className={`${INPUT_CLS} pl-10`}
              />
              <Lock className="w-4 h-4 text-[#A798D1] absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={changingPwd}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#8B2CF5] to-[#6C35FF] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(139,44,245,0.45)] disabled:opacity-50"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>{changingPwd ? 'Yangilanmoqda...' : 'Admin parolini yangilash'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};

// ================= 6. NOTIFICATIONS PAGE =================
interface NotificationsPageProps {
  notifications: AdminNotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<AdminNotificationItem[]>>;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const AdminNotificationsPage: React.FC<NotificationsPageProps> = ({
  notifications,
  setNotifications,
  showToast
}) => {
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Barcha bildirishnomalar o‘qildi deb belgilandi', 'success');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-black text-white">Bildirishnomalar</h2>
          <p className="text-xs text-[#A798D1]">Buyurtmalar, foydalanuvchilar va tizim xabarlari</p>
        </div>
        <button
          onClick={markAllRead}
          className="px-4 py-2 rounded-xl bg-[#8B2CF5]/20 border border-[#8B2CF5]/40 text-xs font-bold text-[#D8CCF7] hover:bg-[#8B2CF5]/30 inline-flex items-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Barchasini o‘qilgan qilish</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() =>
              setNotifications((prev) =>
                prev.map((item) => (item.id === n.id ? { ...item, read: true } : item))
              )
            }
            className={`${CARD_CLS} p-4 flex items-start justify-between gap-4 cursor-pointer transition-all ${
              !n.read ? 'border-[#8B2CF5]/55 bg-[#8B2CF5]/10' : 'opacity-80'
            }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  n.type === 'order'
                    ? 'bg-[#8B2CF5]/25 text-[#C9A0FF]'
                    : n.type === 'user'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : n.type === 'stock'
                    ? 'bg-orange-500/20 text-orange-300'
                    : 'bg-blue-500/20 text-blue-300'
                }`}
              >
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-white">{n.title}</h4>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#8B2CF5] shadow-[0_0_8px_#8B2CF5]" />}
                </div>
                <p className="text-xs text-[#B9A7E6] mt-0.5">{n.message}</p>
                <span className="text-[10px] text-[#8E7DB8] mt-1 block">{n.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ================= 7. HELP PAGE =================
export const AdminHelpPage: React.FC = () => {
  const faqs = [
    {
      q: 'Admin panelga qanday yashirin kirish mumkin?',
      a: 'Brauzerda /admin manziliga o‘ting, klaviaturada Ctrl + Shift + A bosing yoki sayt pastidagi mualliflik huquqi matnini 5 marta bosing.'
    },
    {
      q: 'Admin parolini qanday o‘zgartiraman?',
      a: 'Chap menyudan «Sozlamalar» bo‘limiga o‘ting va o‘ng tarafdagi «Xavfsizlik va parol» formasida joriy va yangi parolni kiriting.'
    },
    {
      q: 'Kiritilgan mahsulotlarni AI qanday tekshiradi?',
      a: '«Mahsulotlar» bo‘limidagi «AI bilan tekshirish» tugmasini bosing — sun’iy intellekt narx, zaxira va tavsiflarni to‘liq tahlil qilib beradi.'
    }
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-black text-white">Yordam markazi</h2>
        <p className="text-xs text-[#A798D1]">Ko‘p so‘raladigan savollar va texnik qo‘llab-quvvatlash</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className={`${CARD_CLS} p-5 space-y-2`}>
              <div className="flex items-center gap-2 text-sm font-extrabold text-white">
                <HelpCircle className="w-4 h-4 text-[#C084FC] shrink-0" />
                <span>{f.q}</span>
              </div>
              <p className="text-xs text-[#B9A7E6] leading-relaxed pl-6">{f.a}</p>
            </div>
          ))}
        </div>

        <div className={`${CARD_CLS} p-6 space-y-4 h-fit`}>
          <h3 className="text-base font-extrabold text-white">Tezkor aloqa</h3>
          <div className="space-y-3 text-xs text-[#D8CCF7]">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+998 70 038 08 15</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C084FC]" />
              <span>support@aurammarket.uz</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageSquare className="w-4 h-4 text-blue-400" />
              <span>Telegram bot: 24/7 faol</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

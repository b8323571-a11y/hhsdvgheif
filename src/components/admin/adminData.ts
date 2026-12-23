export type AdminSection =
  | 'dashboard'
  | 'orders'
  | 'users'
  | 'products'
  | 'categories'
  | 'videos'
  | 'analytics'
  | 'settings'
  | 'notifications'
  | 'help';

export type TimeFilter = '7 kun' | '30 kun' | '90 kun' | '1 yil';

export interface SalesPoint {
  label: string;
  revenue: number; // in millions UZS
  orders: number;
}

export const SALES_DATA: Record<TimeFilter, SalesPoint[]> = {
  '7 kun': [
    { label: 'Dush', revenue: 11.4, orders: 142 },
    { label: 'Sesh', revenue: 14.8, orders: 186 },
    { label: 'Chor', revenue: 12.6, orders: 164 },
    { label: 'Pay', revenue: 18.2, orders: 229 },
    { label: 'Juma', revenue: 21.5, orders: 271 },
    { label: 'Shan', revenue: 16.9, orders: 214 },
    { label: 'Yak', revenue: 24.3, orders: 308 }
  ],
  '30 kun': [
    { label: '1-hafta', revenue: 64.2, orders: 812 },
    { label: '2-hafta', revenue: 78.5, orders: 964 },
    { label: '3-hafta', revenue: 71.9, orders: 890 },
    { label: '4-hafta', revenue: 98.7, orders: 1245 }
  ],
  '90 kun': [
    { label: 'Oktabr', revenue: 214.0, orders: 2680 },
    { label: 'Noyabr', revenue: 268.4, orders: 3410 },
    { label: 'Dekabr', revenue: 342.8, orders: 4290 }
  ],
  '1 yil': [
    { label: 'Yan', revenue: 48, orders: 610 },
    { label: 'Fev', revenue: 54, orders: 685 },
    { label: 'Mar', revenue: 69, orders: 840 },
    { label: 'Apr', revenue: 62, orders: 760 },
    { label: 'May', revenue: 74, orders: 920 },
    { label: 'Iyn', revenue: 81, orders: 1010 },
    { label: 'Iyl', revenue: 79, orders: 985 },
    { label: 'Avg', revenue: 86, orders: 1080 },
    { label: 'Sen', revenue: 91, orders: 1140 },
    { label: 'Okt', revenue: 94, orders: 1190 },
    { label: 'Noy', revenue: 96, orders: 1215 },
    { label: 'Dek', revenue: 112, orders: 1410 }
  ]
};

export interface OrderStatusSlice {
  label: string;
  percent: number;
  count: number;
  color: string;
  badgeClass: string;
}

export const ORDER_STATUS_SLICES: OrderStatusSlice[] = [
  {
    label: 'Yangi',
    percent: 35,
    count: 4389,
    color: '#8B2CF5',
    badgeClass: 'bg-[#8B2CF5]/20 text-[#C9A0FF] border-[#8B2CF5]/40'
  },
  {
    label: 'Jarayonda',
    percent: 40,
    count: 5016,
    color: '#3B82F6',
    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40'
  },
  {
    label: 'Yetkazilgan',
    percent: 20,
    count: 2508,
    color: '#10B981',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  },
  {
    label: 'Bekor qilingan',
    percent: 5,
    count: 627,
    color: '#F97316',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40'
  }
];

export interface SampleRecentOrder {
  id: string;
  userName: string;
  userAvatar: string;
  userPhone: string;
  userAddress: string;
  productName: string;
  productImage: string;
  amount: number;
  status: 'Yetkazilgan' | 'Jarayonda' | 'Yangi' | 'Bekor qilingan';
  date: string;
}

export const SAMPLE_RECENT_ORDERS: SampleRecentOrder[] = [
  {
    id: 'AM-8492',
    userName: 'Aziza Karimova',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
    userPhone: '+998 90 452 18 33',
    userAddress: 'Toshkent sh., Yunusobod t., 4-mavze',
    productName: 'iPhone 16 Pro Max 256GB',
    productImage: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=120&q=80',
    amount: 16500000,
    status: 'Yetkazilgan',
    date: '21.12.2026'
  },
  {
    id: 'AM-8491',
    userName: 'Sardorbek Alimov',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    userPhone: '+998 93 771 09 44',
    userAddress: 'Samarqand sh., Amir Temur ko‘chasi, 18',
    productName: 'Sony WH-1000XM5',
    productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=120&q=80',
    amount: 4250000,
    status: 'Jarayonda',
    date: '21.12.2026'
  },
  {
    id: 'AM-8490',
    userName: 'Malika Toshmatova',
    userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
    userPhone: '+998 99 302 11 75',
    userAddress: 'Buxoro sh., Naqshband ko‘chasi, 7',
    productName: 'MacBook Air M3 13"',
    productImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=120&q=80',
    amount: 14900000,
    status: 'Yangi',
    date: '20.12.2026'
  },
  {
    id: 'AM-8489',
    userName: 'Jasur Rahimov',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80',
    userPhone: '+998 91 554 20 12',
    userAddress: 'Farg‘ona sh., Al-Farg‘oniy, 24',
    productName: 'Apple Watch Ultra 2',
    productImage: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=120&q=80',
    amount: 9400000,
    status: 'Bekor qilingan',
    date: '20.12.2026'
  },
  {
    id: 'AM-8488',
    userName: 'Dilnoza Saidova',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80',
    userPhone: '+998 97 801 44 66',
    userAddress: 'Toshkent sh., Chilonzor t., 9-mavze',
    productName: 'Dyson V15 Detect',
    productImage: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=120&q=80',
    amount: 8200000,
    status: 'Yetkazilgan',
    date: '19.12.2026'
  }
];

export interface AdminUserItem {
  id: string;
  name: string;
  username: string;
  phone: string;
  avatar: string;
  online: boolean;
  lastActive: string;
  ordersCount: number;
  totalSpent: number;
  blocked: boolean;
  joinedAt: string;
}

export const INITIAL_ADMIN_USERS: AdminUserItem[] = [
  {
    id: 'u-1',
    name: 'Aziza Karimova',
    username: 'aziza_k',
    phone: '+998 90 452 18 33',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80',
    online: true,
    lastActive: 'Hozir onlayn',
    ordersCount: 14,
    totalSpent: 28450000,
    blocked: false,
    joinedAt: '12.08.2026'
  },
  {
    id: 'u-2',
    name: 'Sardorbek Alimov',
    username: 'sardor99',
    phone: '+998 93 771 09 44',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80',
    online: true,
    lastActive: '2 daqiqa oldin',
    ordersCount: 9,
    totalSpent: 19200000,
    blocked: false,
    joinedAt: '03.09.2026'
  },
  {
    id: 'u-3',
    name: 'Malika Toshmatova',
    username: 'malika_t',
    phone: '+998 99 302 11 75',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
    online: false,
    lastActive: '14 daqiqa oldin',
    ordersCount: 6,
    totalSpent: 14900000,
    blocked: false,
    joinedAt: '21.09.2026'
  },
  {
    id: 'u-4',
    name: 'Jasur Rahimov',
    username: 'jasur_dev',
    phone: '+998 91 554 20 12',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80',
    online: true,
    lastActive: 'Hozir onlayn',
    ordersCount: 11,
    totalSpent: 22600000,
    blocked: false,
    joinedAt: '05.10.2026'
  },
  {
    id: 'u-5',
    name: 'Dilnoza Saidova',
    username: 'dilnoza_s',
    phone: '+998 97 801 44 66',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80',
    online: false,
    lastActive: '38 daqiqa oldin',
    ordersCount: 4,
    totalSpent: 8200000,
    blocked: false,
    joinedAt: '18.11.2026'
  },
  {
    id: 'u-6',
    name: 'Bekzod Nurmatov',
    username: 'bekzod_n',
    phone: '+998 94 210 55 89',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&q=80',
    online: false,
    lastActive: '2 soat oldin',
    ordersCount: 2,
    totalSpent: 1950000,
    blocked: true,
    joinedAt: '01.12.2026'
  }
];

export interface AdminCategoryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const INITIAL_ADMIN_CATEGORIES: AdminCategoryItem[] = [
  {
    id: 'cat-1',
    name: 'Elektronika',
    description: 'Quloqchinlar, aqlli soatlar va audio texnika',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    productCount: 312
  },
  {
    id: 'cat-2',
    name: 'Telefonlar',
    description: 'Eng so‘nggi smartfonlar va flagman modellar',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80',
    productCount: 245
  },
  {
    id: 'cat-3',
    name: 'Kompyuterlar',
    description: 'Noutbuklar, ultrabuklar va aksessuarlar',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',
    productCount: 184
  },
  {
    id: 'cat-4',
    name: 'Kiyim-kechak',
    description: 'Zamonaviy erkaklar va ayollar kiyimlari',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&q=80',
    productCount: 226
  },
  {
    id: 'cat-5',
    name: 'Aksessuarlar',
    description: 'Hamyonlar, ko‘zoynaklar va sumkalar',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
    productCount: 118
  },
  {
    id: 'cat-6',
    name: 'Uy jihozlari',
    description: 'Aqlli uy texnikasi va oshxona buyumlari',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
    productCount: 163
  }
];

export interface AdminVideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  views: number;
  thumbnail: string;
  videoUrl: string;
  createdAt: string;
}

export const INITIAL_ADMIN_VIDEOS: AdminVideoItem[] = [
  {
    id: 'vid-1',
    title: 'iPhone 16 Pro Max — To‘liq sharh',
    description: 'Kamera, titanium korpus va batareya sinovi natijalari.',
    duration: '08:24',
    views: 14820,
    thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80',
    videoUrl: '',
    createdAt: '19.12.2026'
  },
  {
    id: 'vid-2',
    title: 'Yangi Yil uchun TOP-5 sovg‘alar',
    description: 'Har qanday budjetga mos eng yaxshi bayram sovg‘alari.',
    duration: '05:40',
    views: 21340,
    thumbnail: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?w=500&q=80',
    videoUrl: '',
    createdAt: '16.12.2026'
  },
  {
    id: 'vid-3',
    title: 'Sony WH-1000XM5 shovqin so‘ndirish testi',
    description: 'Metro va ko‘cha sharoitida ANC tizimini tekshirdik.',
    duration: '06:15',
    views: 9540,
    thumbnail: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    videoUrl: '',
    createdAt: '12.12.2026'
  }
];

export interface AdminNotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'user' | 'system' | 'stock';
}

export const INITIAL_NOTIFICATIONS: AdminNotificationItem[] = [
  {
    id: 'n-1',
    title: 'Yangi buyurtma #AM-8492',
    message: 'Aziza Karimova 16 500 000 so‘mlik iPhone 16 Pro Max buyurtma qildi.',
    time: '5 daqiqa oldin',
    read: false,
    type: 'order'
  },
  {
    id: 'n-2',
    title: 'Yangi foydalanuvchi ro‘yxatdan o‘tdi',
    message: 'Sardorbek Alimov (@sardor99) platformaga qo‘shildi.',
    time: '18 daqiqa oldin',
    read: false,
    type: 'user'
  },
  {
    id: 'n-3',
    title: 'Ombor ogohlantirishi',
    message: 'AirPods Pro 2 zaxirasi 4 dona qoldi. Zaxirani to‘ldirish tavsiya etiladi.',
    time: '1 soat oldin',
    read: false,
    type: 'stock'
  },
  {
    id: 'n-4',
    title: 'Tizim xavfsizligi yangilandi',
    message: 'Barcha admin sessiyalari va parol shifrlash tekshiruvdan o‘tdi.',
    time: 'Kecha, 22:10',
    read: true,
    type: 'system'
  }
];

export function formatAdminStatus(status: string): {
  label: 'Yetkazilgan' | 'Jarayonda' | 'Yangi' | 'Bekor qilingan';
  className: string;
} {
  const s = (status || '').toLowerCase();
  if (s.includes('berildi') || s.includes('yetkazilgan')) {
    return {
      label: 'Yetkazilgan',
      className: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
    };
  }
  if (s.includes('bekor')) {
    return {
      label: 'Bekor qilingan',
      className: 'bg-orange-500/15 text-orange-300 border border-orange-500/35'
    };
  }
  if (s.includes('yetkazilmoqda') || s.includes('tayyorlan') || s.includes('jarayon')) {
    return {
      label: 'Jarayonda',
      className: 'bg-blue-500/15 text-blue-300 border border-blue-500/35'
    };
  }
  return {
    label: 'Yangi',
    className: 'bg-[#8B2CF5]/20 text-[#D0ACFF] border border-[#8B2CF5]/40'
  };
}

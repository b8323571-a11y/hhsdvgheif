import { Product } from '../types';

export const initialProducts: Product[] = [
  // ==================== ELEKTRONIKA ====================
  {
    id: 'prod-el-1',
    name: 'Sony WH-1000XM5 Simsiz Quloqchin',
    category: 'Elektronika',
    price: 4250000,
    originalPrice: 4800000,
    discountPercent: 11,
    rating: 4.9,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80',
    description: 'Eng ilg‘or shovqinni so‘ndirish (ANC) tizimiga ega premium simsiz quloqchin. 30 soatgacha batareya quvvati va kristall toza qo‘ng‘iroq sifati.',
    features: [
      'Faol shovqin so‘ndirish (Industry-leading ANC)',
      '30 soatlik avtonom ishlash vaqti',
      'Tezkor quvvatlash: 3 daqiqada 3 soat',
      'LDAC va Hi-Res Audio qo‘llab-quvvatlashi'
    ],
    specs: {
      'Turi': 'Simsiz / Bluetooth 5.2',
      'Og‘irligi': '250 g',
      'Batareya': '30 soat (ANC yoqilgan)',
      'Mikrofon': '8 ta mikrofonli beamforming',
      'Kafolat': '12 oy rasmiy'
    },
    stock: 15,
    isPopular: true,
    isFeatured: true,
    tags: ['quloqchin', 'sony', 'anc', 'musiqa', 'premium']
  },
  {
    id: 'prod-el-2',
    name: 'Marshall Stanmore III Bluetooth Kolonka',
    category: 'Elektronika',
    price: 4950000,
    originalPrice: 5500000,
    discountPercent: 10,
    rating: 4.8,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80',
    description: 'Afsonaviy Marshall rok-n-roll dizayni va xonani to‘ldiruvchi chuqur bas ovoz. Bluetooth 5.2 va analog boshqaruv tugmalari.',
    features: [
      'Keng fazoviy ovoz maydoni',
      '80W kuchli stereo chiqish',
      'Vintage charm va messing bezaklar',
      'Marshall Bluetooth maxsus ilovasi'
    ],
    specs: {
      'Quvvati': '80 Watt RMS',
      'Ulanish': 'Bluetooth 5.2, AUX 3.5mm, RCA',
      'Og‘irligi': '4.25 kg',
      'Rang': 'Qora / Oltin',
      'Kafolat': '1 yil'
    },
    stock: 8,
    isPopular: false,
    isFeatured: true,
    tags: ['kolonka', 'akustika', 'marshall', 'ovoz', 'retro']
  },
  {
    id: 'prod-el-3',
    name: 'Apple Watch Ultra 2 Smart Soat (Titanium)',
    category: 'Elektronika',
    price: 9800000,
    originalPrice: 10500000,
    discountPercent: 7,
    rating: 5.0,
    reviewCount: 96,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&q=80',
    description: 'Ekstremal sharoitlar va sport uchun yaratilgan titan korpusli aqlli soat. 3000 nit yorqinlikdagi displey va ikki chastotali GPS.',
    features: [
      '49mm aviatsiya darajasidagi titan korpus',
      '3000 nit eng yorqin Retina displey',
      '72 soatgacha energiya tejash rejimi',
      '100 metr chuqurlikkacha suvga chidamli'
    ],
    specs: {
      'Displey': 'OLED Always-On 49mm',
      'Material': 'Titanium va Safir shisha',
      'Sensorlar': 'EKG, puls, qon kislorodi, chuqurlik o‘lchagich',
      'Kafolat': '12 oy Apple rasmiy'
    },
    stock: 12,
    isPopular: true,
    isNew: true,
    tags: ['soat', 'apple', 'smartwatch', 'sport', 'titan']
  },
  {
    id: 'prod-el-4',
    name: 'Anker Soundcore Space One Quloqchin',
    category: 'Elektronika',
    price: 950000,
    originalPrice: 1200000,
    discountPercent: 21,
    rating: 4.7,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80',
    description: 'Budjetga mos, 2 barobar kuchaytirilgan shovqin pasaytiruvchi ajoyib quloqchin. 55 soat musiqa tinglash imkoniyati.',
    features: [
      'Adaptiv shovqin pasaytirish (98% gacha)',
      '55 soat o‘ynash vaqti',
      'Hi-Res simsiz audio',
      'Qulay buklanuvchi dizayn'
    ],
    specs: {
      'Batareya': '55 soat (ANC o‘chiq) / 40 soat (ANC yoqilgan)',
      'Ulanish': 'Bluetooth 5.3',
      'Vazni': '265 g',
      'Kafolat': '6 oy'
    },
    stock: 25,
    isPopular: false,
    tags: ['quloqchin', 'anker', 'budjet', 'sovg‘a', 'arzon']
  },

  // ==================== TELEFONLAR ====================
  {
    id: 'prod-ph-1',
    name: 'Apple iPhone 15 Pro Max 256GB Natural Titanium',
    category: 'Telefonlar',
    price: 15400000,
    originalPrice: 16800000,
    discountPercent: 8,
    rating: 4.9,
    reviewCount: 210,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
    description: 'A17 Pro chipli birinchi titan korpusli iPhone. 5x optik zumga ega 48MP kamera va yangi Action Button tugmasi.',
    features: [
      'A17 Pro 3nm inqilobiy chip',
      '5x optik zum periskop telephoto kamera',
      'Aerokosmik sinfdagi titan korpus',
      'USB-C 3.0 tezkor ma’lumot uzatish'
    ],
    specs: {
      'Ekran': '6.7 dyuym Super Retina XDR OLED 120Hz',
      'Doimiy xotira': '256 GB',
      'Operativ xotira': '8 GB RAM',
      'Kamera': '48 MP + 12 MP + 12 MP',
      'Akkumulyator': '4422 mA/soat',
      'Kafolat': '1 yil'
    },
    stock: 14,
    isPopular: true,
    isFeatured: true,
    tags: ['iphone', 'apple', 'titan', 'telefon', 'smartfon', 'kamera']
  },
  {
    id: 'prod-ph-2',
    name: 'Samsung Galaxy S24 Ultra 512GB Titanium Gray',
    category: 'Telefonlar',
    price: 14800000,
    originalPrice: 16200000,
    discountPercent: 9,
    rating: 4.9,
    reviewCount: 175,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
    description: 'Galaxy AI sun’iy intellekt tizimi bilan to‘ldirilgan eng qudratli Android smartfon. 200MP kamera va o‘rnatilgan S-Pen stilus.',
    features: [
      'Galaxy AI intellektual vositalari (Circle to Search)',
      '200 MP ultra-tiniq asosiy sensor',
      'Snapdragon 8 Gen 3 for Galaxy protsessori',
      'Titanium rom va aksil-porlash oynasi'
    ],
    specs: {
      'Ekran': '6.8 dyuym Dynamic AMOLED 2X 120Hz QHD+',
      'Doimiy xotira': '512 GB',
      'Operativ xotira': '12 GB RAM',
      'Kamera': '200 MP + 50 MP + 12 MP + 10 MP',
      'Akkumulyator': '5000 mA/soat (45W tez quvvatlash)',
      'Kafolat': '12 oy rasmiy'
    },
    stock: 18,
    isPopular: true,
    tags: ['samsung', 'galaxy', 'ai', 'spen', 'android', 'telefon']
  },
  {
    id: 'prod-ph-3',
    name: 'Xiaomi 14 512GB Black (Leica Optika)',
    category: 'Telefonlar',
    price: 9200000,
    originalPrice: 10100000,
    discountPercent: 9,
    rating: 4.8,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
    description: 'Kompakt flagman o‘lchami, afsonaviy Leica Summilux optikasi va Snapdragon 8 Gen 3 eng yangi kuchi.',
    features: [
      'Leica professional linzalari va rang profillari',
      'Kompakt 6.36 dyuym qulay korpus',
      '90W HyperCharge simli quvvatlash (31 daqiqada 100%)',
      '3000 nit cho‘qqi yorqinligi'
    ],
    specs: {
      'Ekran': '6.36 dyuym LTPO OLED 120Hz',
      'Xotira': '512 GB / 12 GB RAM',
      'Protsessor': 'Snapdragon 8 Gen 3',
      'Kafolat': '12 oy'
    },
    stock: 10,
    tags: ['xiaomi', 'leica', 'telefon', 'flagman']
  },
  {
    id: 'prod-ph-4',
    name: 'Samsung Galaxy A55 5G 128GB Awesome Navy',
    category: 'Telefonlar',
    price: 4300000,
    originalPrice: 4800000,
    discountPercent: 10,
    rating: 4.7,
    reviewCount: 130,
    image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=80',
    description: 'Metall hoshiyali mustahkam dizayn, ajoyib Super AMOLED ekran va hamyonbop flagman sifatlari.',
    features: [
      'Metall ramka va Gorilla Glass Victus+ himoyasi',
      '50MP OIS asosiy kamera va tungi surat rejimi',
      'IP67 chang va suvga chidamlilik',
      '4 yillik OS yangilanish kafolati'
    ],
    specs: {
      'Ekran': '6.6 dyuym Super AMOLED 120Hz FHD+',
      'Xotira': '128 GB / 8 GB RAM',
      'Batareya': '5000 mA/soat',
      'Kafolat': '12 oy'
    },
    stock: 22,
    isPopular: true,
    tags: ['samsung', 'a55', 'arzon', 'smartfon', 'telefon']
  },

  // ==================== KOMPYUTERLAR ====================
  {
    id: 'prod-pc-1',
    name: 'Apple MacBook Pro 16 M3 Max 36GB / 1TB Space Black',
    category: 'Kompyuterlar',
    price: 36500000,
    originalPrice: 39000000,
    discountPercent: 6,
    rating: 5.0,
    reviewCount: 84,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
    description: 'Dasturchilar, 3D render va video montaj ustalari uchun eng qudratli noutbuk. 22 soatgacha batareya quvvati.',
    features: [
      'Apple M3 Max (14-yadroli CPU, 30-yadroli GPU)',
      '16.2 dyuym Liquid Retina XDR displey (1600 nit)',
      '36 GB birlashgan tezkor xotira',
      '22 soatlik aqlbovar qilmas avtonomiya'
    ],
    specs: {
      'Protsessor': 'Apple M3 Max',
      'RAM': '36 GB Unified Memory',
      'Xotira': '1 TB Superfast SSD',
      'Ekran': '16.2 dyuym ProMotion 120Hz',
      'Kafolat': '1 yil'
    },
    stock: 5,
    isFeatured: true,
    tags: ['macbook', 'apple', 'noutbuk', 'dasturlash', 'm3', 'render']
  },
  {
    id: 'prod-pc-2',
    name: 'ASUS ROG Zephyrus G16 OLED Gaming Laptop',
    category: 'Kompyuterlar',
    price: 24500000,
    originalPrice: 27000000,
    discountPercent: 9,
    rating: 4.9,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80',
    description: 'Yupqa alyuminiy korpus, 240Hz ROG Nebula OLED displey va RTX 4070 grafik kartasi bilan o‘yin va ishda tengsiz.',
    features: [
      'Intel Core Ultra 9 185H sun’iy intellekt chipi',
      'NVIDIA GeForce RTX 4070 8GB GDDR6',
      '2.5K 240Hz 0.2ms OLED displey',
      'Faqat 1.85 kg yengil premium korpus'
    ],
    specs: {
      'Protsessor': 'Intel Core Ultra 9 185H',
      'Videokarta': 'RTX 4070 8GB',
      'RAM': '32 GB LPDDR5X',
      'SSD': '1 TB NVMe PCIe 4.0',
      'Kafolat': '2 yil'
    },
    stock: 7,
    isPopular: true,
    tags: ['asus', 'rog', 'noutbuk', 'o‘yin', 'gaming', 'rtx4070']
  },
  {
    id: 'prod-pc-3',
    name: 'Lenovo ThinkPad X1 Carbon Gen 12 Ultrabook',
    category: 'Kompyuterlar',
    price: 19800000,
    originalPrice: 22000000,
    discountPercent: 10,
    rating: 4.8,
    reviewCount: 39,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80',
    description: 'Biznes va professionallar uchun afsonaviy uglerod tolali eng yengil va ishonchli noutbuk. Ergonomik klaviatura.',
    features: [
      'Uglerod tolasi va magniy qotishmasi korpusi',
      'Vazni bor-yo‘g‘i 1.09 kg',
      'Ergonomik afsonaviy ThinkPad klaviaturasi',
      'Harbiy MIL-STD 810H chidamlilik sertifikati'
    ],
    specs: {
      'Protsessor': 'Intel Core Ultra 7 155H',
      'RAM': '32 GB LPDDR5X',
      'SSD': '1 TB SSD',
      'Ekran': '14 dyuym 2.8K OLED',
      'Kafolat': '3 yil xalqaro'
    },
    stock: 6,
    tags: ['lenovo', 'thinkpad', 'biznes', 'noutbuk', 'ofis']
  },
  {
    id: 'prod-pc-4',
    name: 'Redmi Book Pro 15 2024 Core Ultra 5',
    category: 'Kompyuterlar',
    price: 9800000,
    originalPrice: 11200000,
    discountPercent: 12,
    rating: 4.7,
    reviewCount: 61,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    description: 'Talabalar va dasturlashni boshlovchilar uchun eng yaxshi narx-sifat mutanosibligiga ega 3.1K 165Hz displeyli noutbuk.',
    features: [
      '3.1K 165Hz ajoyib yorqin ekran',
      'Intel Core Ultra 5 125H yangi avlod protsessor',
      '99 Vt/soat katta sig‘imli batareya',
      'Yaxlit metall korpus'
    ],
    specs: {
      'Protsessor': 'Intel Core Ultra 5 125H',
      'RAM': '16 GB LPDDR5X',
      'SSD': '512 GB PCIe 4.0',
      'Ekran': '15.6 dyuym 3.1K 165Hz',
      'Kafolat': '1 yil'
    },
    stock: 12,
    isPopular: true,
    tags: ['redmi', 'xiaomi', 'arzon noutbuk', 'talaba', 'dasturlash']
  },

  // ==================== KIYIM-KECHAK ====================
  {
    id: 'prod-cl-1',
    name: 'Klassik Erkaklar Premium Jun Kostyum-Shimi',
    category: 'Kiyim-kechak',
    price: 2450000,
    originalPrice: 3100000,
    discountPercent: 21,
    rating: 4.9,
    reviewCount: 45,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    description: '100% Italiya tabiiy junidan tayyorlangan nafis tikilgan ikki qismli klassik kostyum. To‘y, bayram va rasmiy uchrashuvlar uchun ideal.',
    features: [
      '100% nozik italyan merinos juni',
      'Nafas oluvchi viskoza astar',
      'Zamonaviy slim-fit bichim',
      'G‘ijimlanmaydigan mato texnologiyasi'
    ],
    specs: {
      'Material': '100% Jun (Super 130s)',
      'O‘lchamlar': '48, 50, 52, 54, 56',
      'Rang': 'To‘q ko‘k (Navy Blue)',
      'Ishlab chiqaruvchi': 'Turkiya / Italiya'
    },
    stock: 15,
    isPopular: true,
    tags: ['kostyum', 'kiyim', 'erkaklar', 'klassika', 'to‘y']
  },
  {
    id: 'prod-cl-2',
    name: 'Nike Sportswear Tech Fleece To‘plami (Xudi + Shim)',
    category: 'Kiyim-kechak',
    price: 1850000,
    originalPrice: 2200000,
    discountPercent: 16,
    rating: 4.8,
    reviewCount: 92,
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=800&q=80',
    description: 'Issiqlikni ushlovchi va yengil bo‘lgan original Tech Fleece matosi. Shahar ko‘chasi va sport mashg‘ulotlari uchun qulay.',
    features: [
      'Yengil ikki tomonlama silliq mato',
      'Termo-yopishtirilgan fermuar cho‘ntaklar',
      'Erkin va zamonaviy o‘tirish',
      'Original Nike shtrix kodi bilan'
    ],
    specs: {
      'Tarkibi': '66% paxta, 34% poliester',
      'O‘lcham': 'S, M, L, XL',
      'Rang': 'Kulrang / Qora hoshiya',
      'Parvarish': 'Mashinada yuvish mumkin'
    },
    stock: 20,
    isPopular: true,
    tags: ['nike', 'tech fleece', 'sport kiyim', 'xudi', 'kostyum']
  },
  {
    id: 'prod-cl-3',
    name: 'Ayollar Elegant Kuz-Qish Kashemir Paltosi',
    category: 'Kiyim-kechak',
    price: 2100000,
    originalPrice: 2600000,
    discountPercent: 19,
    rating: 4.9,
    reviewCount: 57,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    description: 'Qulay kamarli, yumshoq kashemir va jun aralashmasidan ishlangan hashamatli ayollar paltosi. Sovuq kunlarda iliqlik va go‘zallik.',
    features: [
      'Yumshoq va issiq tabiiy kashemir',
      'Klassik ingliz yoqasi va kamar',
      'Chuqur qulay yon cho‘ntaklar',
      'Har qanday poyabzal bilan mos tushadi'
    ],
    specs: {
      'Material': '70% Jun, 30% Kashemir',
      'O‘lchamlar': 'S, M, L',
      'Rang': 'Kamel / Qumrang',
      'Mavsum': 'Kuz / Qish'
    },
    stock: 11,
    isFeatured: true,
    tags: ['palto', 'ayollar', 'kashemir', 'moda', 'kiyim']
  },
  {
    id: 'prod-cl-4',
    name: 'Oversize 100% Paxta Premium Erkaklar Futbolkasi',
    category: 'Kiyim-kechak',
    price: 220000,
    originalPrice: 290000,
    discountPercent: 24,
    rating: 4.7,
    reviewCount: 114,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80',
    description: 'Zichligi 240 g/m² bo‘lgan og‘ir va sifatli tabiiy paxta matosidan tayyorlangan oversize fason kundalik futbolka.',
    features: [
      '240 GSM zich taralgan paxta',
      'Cho‘zilmaydigan mustahkam yoqa',
      'Bo‘yoq o‘chmaydi va tivit chiqarmaydi'
    ],
    specs: {
      'Material': '100% Organik Paxta',
      'O‘lcham': 'M, L, XL, XXL',
      'Rang': 'Sut rang / Oq',
      'Kafolat': 'Sifat kafolati'
    },
    stock: 45,
    tags: ['futbolka', 'arzon', 'kiyim', 'paxta', 'sovg‘a']
  },

  // ==================== AKSESSUARLAR ====================
  {
    id: 'prod-ac-1',
    name: 'Montblanc Meisterstück Tabiiy Teri Hamyon',
    category: 'Aksessuarlar',
    price: 1850000,
    originalPrice: 2300000,
    discountPercent: 20,
    rating: 5.0,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80',
    description: 'Haqiqiy buzoq terisidan ishlangan erkaklar uchun nufuzli hamyon. 8 ta karta bo‘limi, kupyuralar va RFID himoyasi.',
    features: [
      'Haqiqiy to‘liq donador buzoq terisi',
      'RFID ma’lumotlarni o‘g‘irlashdan himoya',
      'Paladiy qoplamali ramziy Montblanc emblemasi',
      'Sovg‘a qutisi va sertifikati bilan'
    ],
    specs: {
      'Material': '100% Tabiiy Teri',
      'O‘lchami': '11 x 9.5 sm',
      'Rang': 'Chuqur Qora',
      'Kafolat': '2 yil'
    },
    stock: 14,
    isPopular: true,
    isFeatured: true,
    tags: ['hamyon', 'charm', 'montblanc', 'aksessuar', 'sovg‘a']
  },
  {
    id: 'prod-ac-2',
    name: 'Ray-Ban Aviator Classic Polarized Ko‘zoynagi',
    category: 'Aksessuarlar',
    price: 1450000,
    originalPrice: 1750000,
    discountPercent: 17,
    rating: 4.8,
    reviewCount: 76,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
    description: '1937-yildan beri afsonaviy aviator modeli. Polarizatsiyalangan shisha linzalar ko‘zni 100% UV nurlaridan to‘liq asraydi.',
    features: [
      '100% UV400 quyosh nurlaridan himoya',
      'Polarizatsiyalangan kristal shisha',
      'Oltin rangli yengil metall hoshiya',
      'Teri g‘ilof va mikrospetsial mato'
    ],
    specs: {
      'Linza kengligi': '58 mm',
      'Ramka materiali': 'Metall',
      'Ishlab chiqarilgan': 'Italiya',
      'Kafolat': '1 yil'
    },
    stock: 18,
    tags: ['ko‘zoynak', 'rayban', 'quyosh', 'aksessuar', 'yoz']
  },
  {
    id: 'prod-ac-3',
    name: 'Peak Design Everyday Backpack V2 20L Sumka',
    category: 'Aksessuarlar',
    price: 3200000,
    originalPrice: 3600000,
    discountPercent: 11,
    rating: 4.9,
    reviewCount: 49,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    description: 'Noutbuk, kamera va kundalik buyumlar uchun dunyodagi eng qulay va o‘ylangan ryukzak. 100% suv o‘tkazmaydigan neylon.',
    features: [
      'FlexFold maxsus moslashuvchan bo‘limlar',
      '15-16 dyuym noutbuk uchun himoyalangan cho‘ntak',
      'MagLatch tezkor magnit qulf',
      'Ob-havoga chidamli 400D qayta ishlangan qoplama'
    ],
    specs: {
      'Hajmi': '20 Litr',
      'Og‘irligi': '1.8 kg',
      'Rang': 'Midnight Blue / Charcoal',
      'Kafolat': 'Umrbod kafolat'
    },
    stock: 8,
    tags: ['ryukzak', 'sumka', 'noutbuk sumkasi', 'peak design', 'sayohat']
  },
  {
    id: 'prod-ac-4',
    name: 'Baseus 65W GaN5 Pro Tezkor Zaryadlovchi + Kabel',
    category: 'Aksessuarlar',
    price: 380000,
    originalPrice: 480000,
    discountPercent: 21,
    rating: 4.8,
    reviewCount: 165,
    image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b177?w=800&q=80',
    description: 'Noutbuk, planshet va telefonlarni bir vaqtning o‘zida eng yuqori tezlikda quvvatlovchi ixcham GaN texnologiyali adapter.',
    features: [
      '65W kuchli chiqish (MacBook va noutbuklar uchun)',
      '3 ta port: 2x Type-C + 1x USB-A',
      'BPS II intellektual quvvat taqsimoti',
      '100W 1 metr Type-C kabeli jamlanmada'
    ],
    specs: {
      'Portlar': '2x Type-C, 1x USB-A',
      'Protokollar': 'PD 3.0, QC 4.0+, PPS',
      'Kafolat': '6 oy'
    },
    stock: 40,
    isPopular: true,
    tags: ['zaryadnik', 'baseus', 'kabel', 'arzon', 'sovg‘a', 'adapter']
  },

  // ==================== UY JİHOZLARI ====================
  {
    id: 'prod-hm-1',
    name: 'Dyson V15 Detect Extra Simsiz Changyutgich',
    category: 'Uy jihozlari',
    price: 8900000,
    originalPrice: 9900000,
    discountPercent: 10,
    rating: 5.0,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&q=80',
    description: 'Lazer nuri yordamida ko‘rinmas chang zarrachalarini ko‘rsatuvchi va pyezodatchik orqali quvvatni avtomatik oshiruvchi innovatsion changyutgich.',
    features: [
      'Lazer yoritgichli Fluffy cho‘tka',
      '240 AW kuchli tortish quvvati',
      'LCD displeyda tozalangan chang statistikasi',
      '60 daqiqagacha to‘xtovsiz ishlash'
    ],
    specs: {
      'Tortish kuchi': '240 Air Watt',
      'Ish vaqti': '60 daqiqa',
      'Chang idishi': '0.77 litr',
      'Filtr': 'HEPA 99.99% mayda zarrachalar',
      'Kafolat': '2 yil'
    },
    stock: 9,
    isFeatured: true,
    tags: ['dyson', 'changyutgich', 'tozalash', 'uy jihozlari', 'premium']
  },
  {
    id: 'prod-hm-2',
    name: 'De’Longhi Magnifica S Avtomatik Qahva Mashinasi',
    category: 'Uy jihozlari',
    price: 5800000,
    originalPrice: 6500000,
    discountPercent: 11,
    rating: 4.9,
    reviewCount: 72,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80',
    description: 'Donali qahvani maydalab, bir tugma orqali haqiqiy espresso va nozik kapuchino tayyorlab beruvchi italyan qahva apparati.',
    features: [
      'O‘rnatilgan 13 darajali po‘lat tegirmon',
      'Kapuchinator bilan nozik sut ko‘pigi',
      'Qahva harorati va miqdorini sozlash',
      'Avtomatik yuvilish va oson parvarish'
    ],
    specs: {
      'Bosim': '15 bar',
      'Suv idishi': '1.8 litr',
      'Don idishi': '250 g',
      'Quvvat': '1450 Watt',
      'Kafolat': '2 yil rasmiy'
    },
    stock: 7,
    isPopular: true,
    tags: ['kofe', 'qahva', 'delonghi', 'espresso', 'kapuchino']
  },
  {
    id: 'prod-hm-3',
    name: 'Philips XXL Smart Sensing Airfryer (Moyisz qovurish)',
    category: 'Uy jihozlari',
    price: 3100000,
    originalPrice: 3600000,
    discountPercent: 14,
    rating: 4.8,
    reviewCount: 104,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80',
    description: '90% kamroq yog‘ bilan qarsildoq tovuq, kartoshka fri va pishiriqlar tayyorlovchi katta sig‘imli aqlli aero-gril.',
    features: [
      'Smart Sensing avtomatik pishirish harorati texnologiyasi',
      'Fat Removal ortiqcha yog‘ni ajratib olish tizimi',
      'Butun boshli tovuq yoki 1.4 kg fri sig‘imi',
      'NutriU ilovasida yuzlab mazali retseptlar'
    ],
    specs: {
      'Sig‘imi': '7.3 litr (XXL oilaviy)',
      'Quvvat': '2225 Watt',
      'Harorat': '40°C - 200°C',
      'Kafolat': '2 yil'
    },
    stock: 14,
    tags: ['airfryer', 'oshxona', 'ovqat', 'philips', 'gril']
  },
  {
    id: 'prod-hm-4',
    name: 'Xiaomi Smart Air Purifier 4 Pro Havo Tozalagich',
    category: 'Uy jihozlari',
    price: 2450000,
    originalPrice: 2850000,
    discountPercent: 14,
    rating: 4.8,
    reviewCount: 63,
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80',
    description: '60 m² gacha xonani allergen, chang va yoqimsiz hidlardan 99.97% tozalovchi ionizatorli aqlli havo tozalagich.',
    features: [
      'CADR 500 m³/soat yuqori unumdorlik',
      'PM2.5 va PM10 lazer datchiklari',
      'OLED sensorli sensorli ekran',
      'Mi Home ilovasi va ovozli boshqaruv'
    ],
    specs: {
      'Maydon': '35 - 60 m²',
      'Shovqin darajasi': '33.7 dB (tungi rejim)',
      'Filtr muddati': '6 - 12 oy',
      'Kafolat': '1 yil'
    },
    stock: 16,
    tags: ['havo tozalagich', 'xiaomi', 'uy', 'salomatlik']
  },

  // ==================== SPORT MAHSULOTLARI ====================
  {
    id: 'prod-sp-1',
    name: 'Nike Air Zoom Alphafly NEXT% 3 Marafon Krossovkasi',
    category: 'Sport mahsulotlari',
    price: 3600000,
    originalPrice: 4200000,
    discountPercent: 14,
    rating: 4.9,
    reviewCount: 51,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
    description: 'Dunyo rekordlarini o‘rnatgan professional yugurish krossovkasi. Flyplate uglerod plastinkasi va ikki dona Air Zoom bloki.',
    features: [
      'Butun uzunlikdagi uglerod tolali Flyplate plastinka',
      'ZoomX eng yengil va qaytuvchi ko‘pik taglik',
      'AtomKnit nafas oluvchi ultra-yengil to‘r',
      'Vazni bor-yo‘g‘i 218 gramm'
    ],
    specs: {
      'O‘lchamlar': '40, 41, 42, 43, 44, 45',
      'Vazni': '218 g',
      'Maqsadi': 'Yugurish, marafon, trenirovka',
      'Rang': 'Volt / White'
    },
    stock: 11,
    isPopular: true,
    isFeatured: true,
    tags: ['krossovka', 'nike', 'yugurish', 'sport', 'marafon']
  },
  {
    id: 'prod-sp-2',
    name: 'Bowflex SelectTech 552 Sozlanuvchi Gantellar To‘plami',
    category: 'Sport mahsulotlari',
    price: 4400000,
    originalPrice: 5100000,
    discountPercent: 14,
    rating: 4.9,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
    description: '15 juft alohida gantellar o‘rnini bosuvchi aqlli mexanizm. Birgina diskni burash orqali 2 dan 24 kg gacha vaznni o‘zgartiring.',
    features: [
      'Vazn oralig‘i: 2 kg dan 24 kg gacha (har birida)',
      'Joyni 90% tejovchi ixcham taglik stend',
      'Shovqinsiz rezina qoplama disklar',
      'Mustahkam po‘lat qulflash mexanizmi'
    ],
    specs: {
      'Maksimal vazn': '48 kg (juftlik)',
      'Material': 'Po‘lat, termoplastik qoplama',
      'Kafolat': '2 yil'
    },
    stock: 6,
    tags: ['gantel', 'fitnes', 'sport', 'trenajor', 'uyda mashq']
  },
  {
    id: 'prod-sp-3',
    name: 'Garmin Forerunner 965 Premium Yugurish Soati',
    category: 'Sport mahsulotlari',
    price: 7600000,
    originalPrice: 8400000,
    discountPercent: 10,
    rating: 4.9,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&q=80',
    description: 'Yorqin AMOLED displey, batafsil topografik xaritalar va sportchilar uchun ilg‘or yuklama tahlili.',
    features: [
      '1.4 dyuym yorqin AMOLED sensorli ekran',
      'Titan hoshiya va yengil sport korpusi',
      'GPS rejimida 31 soat, aqlli soatda 23 kun batareya',
      'Yurak urishi, VO2 Max va tayyorgarlik ko‘rsatkichi'
    ],
    specs: {
      'Displey': '1.4 dyuym AMOLED 454x454',
      'Suvga chidamlilik': '5 ATM (50 metr)',
      'Xotira': '32 GB xaritalar va musiqa',
      'Kafolat': '1 yil'
    },
    stock: 8,
    tags: ['garmin', 'sport soat', 'gps', 'yugurish', 'fitnes']
  },
  {
    id: 'prod-sp-4',
    name: 'Manduka PRO Ekologik Professional Yoga Gilamchasi',
    category: 'Sport mahsulotlari',
    price: 780000,
    originalPrice: 950000,
    discountPercent: 18,
    rating: 4.8,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&q=80',
    description: 'Dunyodagi eng mashhur yoga va cho‘zilish gilamchasi. Bo‘g‘imlarni mukammal himoya qiluvchi 6 mm zichlikdagi qalinlik.',
    features: [
      'Toyib ketmaydigan maxsus yuzaki to‘qima',
      'Zich 6 mm amortizatsiya',
      'Toksik moddalarsiz sertifikatlangan material',
      'Yuvish va tozalash oson'
    ],
    specs: {
      'O‘lchami': '180 x 66 sm, qalinligi 6 mm',
      'Og‘irligi': '2.4 kg',
      'Rang': 'To‘q binafsha / Qora'
    },
    stock: 25,
    isPopular: false,
    tags: ['yoga', 'gilamcha', 'sport', 'fitnes', 'sovg‘a']
  },

  // ==================== KITOBLAR ====================
  {
    id: 'prod-bk-1',
    name: 'Atom Odatlar — Jeyms Klir (O‘zbekcha nashr)',
    category: 'Kitoblar',
    price: 85000,
    originalPrice: 110000,
    discountPercent: 23,
    rating: 5.0,
    reviewCount: 340,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
    description: 'Kichik o‘zgarishlar, ulkan natijalar. Yomon odatlardan xalos bo‘lish va har kuni 1% yaxshiroq bo‘lishning ilmiy isbotlangan usuli.',
    features: [
      'New York Times #1 bestselleri',
      'O‘zbek tiliga mukammal tarjima qilingan',
      'Qattiq muqova va sifatli oq qog‘oz',
      'Har bob so‘ngida amaliy xulosalar'
    ],
    specs: {
      'Muallif': 'Jeyms Klir',
      'Sahifalar soni': '320 bet',
      'Muqova': 'Qattiq muqova',
      'Nashriyot': 'Asaxiy Books',
      'Tili': 'O‘zbekcha (lotin)'
    },
    stock: 50,
    isPopular: true,
    isFeatured: true,
    tags: ['kitob', 'atom odatlar', 'shaxsiy rivojlanish', 'arzon', 'sovg‘a']
  },
  {
    id: 'prod-bk-2',
    name: 'Alkimyogar — Paulo Koelo (Klassik nashr)',
    category: 'Kitoblar',
    price: 65000,
    originalPrice: 85000,
    discountPercent: 24,
    rating: 4.8,
    reviewCount: 220,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    description: 'O‘z orzusini izlab Misr ehromlariga yo‘l olgan cho‘pon yigit Santyago haqidagi afsonaviy falsafiy qissa.',
    features: [
      'Dunyo bo‘ylab 85 milliondan ortiq sotilgan',
      'Inson o‘z taqdiri va orzulari sari intilishi haqida',
      'Badiiy nozik bezatilgan sahifalar'
    ],
    specs: {
      'Muallif': 'Paulo Koelo',
      'Sahifalar': '208 bet',
      'Muqova': 'Yumshoq muqova',
      'Tili': 'O‘zbekcha'
    },
    stock: 40,
    tags: ['kitob', 'roman', 'alkimyogar', 'adabiyot', 'sovg‘a']
  },
  {
    id: 'prod-bk-3',
    name: 'Stiv Jobs — Uolter Ayzekson (Eksklyuziv Tarjima)',
    category: 'Kitoblar',
    price: 135000,
    originalPrice: 165000,
    discountPercent: 18,
    rating: 4.9,
    reviewCount: 145,
    image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd3?w=800&q=80',
    description: 'Apple asoschisining qat’iyati, fe’l-atvori, texnologik inqiloblari va shaxsiy hayoti haqidagi to‘liq avtorizatsiyalangan tarjimai holi.',
    features: [
      'Stiv Jobsning shaxsiy ruxsati bilan yozilgan yagona kitob',
      'Nodir arxiv fotosuratlari bilan boyitilgan',
      'Biznes, dizayn va innovatsiyaning eng katta darsligi'
    ],
    specs: {
      'Muallif': 'Uolter Ayzekson',
      'Sahifalar soni': '656 bet',
      'Muqova': 'Qattiq zarhal muqova',
      'Tili': 'O‘zbekcha (lotin)'
    },
    stock: 28,
    isPopular: true,
    tags: ['kitob', 'stiv jobs', 'apple', 'biznes', 'biografiya', 'sovg‘a']
  },
  {
    id: 'prod-bk-4',
    name: 'Boy Ota, Kambag‘al Ota — Robert Kiosaki',
    category: 'Kitoblar',
    price: 75000,
    originalPrice: 95000,
    discountPercent: 21,
    rating: 4.8,
    reviewCount: 290,
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
    description: 'Boylar o‘z farzandlariga kambag‘al va o‘rta sinf o‘rgatmaydigan moliyaviy bilimlarni qanday berishi haqidagi moliyaviy bestseller.',
    features: [
      'Moliyaviy savodxonlikning poydevori',
      'Aktivlar va passivlar o‘rtasidagi haqiqiy farq',
      'Pul siz uchun ishlashini o‘rganish'
    ],
    specs: {
      'Muallif': 'Robert T. Kiosaki',
      'Sahifalar': '256 bet',
      'Muqova': 'Yumshoq',
      'Tili': 'O‘zbekcha'
    },
    stock: 35,
    tags: ['kitob', 'moliya', 'biznes', 'kiosaki', 'arzon']
  }
];

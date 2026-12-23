import { Product } from '../types';

export function normalizeUzbek(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[‘'`ʻʼ]/g, "'")
    .replace(/o['‘`ʻʼ]/g, 'o')
    .replace(/g['‘`ʻʼ]/g, 'g')
    .replace(/[^a-z0-9\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripUzbekSuffix(word: string): string {
  if (!word || word.length <= 3) return word;
  
  const suffixes = [
    'larning', 'larimiz', 'laringiz', 'lariga', 'lardan', 'larni', 'larda', 'larga', 'lari', 'lar',
    'ning', 'dan', 'gan', 'kan', 'qan', 'ga', 'ka', 'qa', 'da', 'ni',
    'ingiz', 'imiz', 'ing', 'im', 'si', 'i',
    'roq', 'cha', 'dek', 'day', 'siz', 'dagi'
  ];

  for (const suf of suffixes) {
    if (word.endsWith(suf) && word.length - suf.length >= 3) {
      return word.slice(0, -suf.length);
    }
  }
  return word;
}

export const CATEGORY_MAP: Record<string, string | string[]> = {
  'telefon': 'Telefonlar',
  'smartfon': 'Telefonlar',
  'ayfon': 'Telefonlar',
  'iphone': 'Telefonlar',
  'samsung': 'Telefonlar',
  'redmi': 'Telefonlar',
  'xiaomi': 'Telefonlar',
  'mobil': 'Telefonlar',
  'aloqa': 'Telefonlar',

  'noutbuk': 'Kompyuterlar',
  'laptop': 'Kompyuterlar',
  'kompyuter': 'Kompyuterlar',
  'macbook': 'Kompyuterlar',
  'asus': 'Kompyuterlar',
  'lenovo': 'Kompyuterlar',
  'thinkpad': 'Kompyuterlar',
  'zephyrus': 'Kompyuterlar',
  'pk': 'Kompyuterlar',
  'pc': 'Kompyuterlar',

  'naushnik': ['prod-el-1', 'prod-el-4'],
  'quloqchin': ['prod-el-1', 'prod-el-4'],
  'headphone': ['prod-el-1', 'prod-el-4'],
  'airpods': 'prod-el-4',
  'kolonka': 'prod-el-2',
  'dinamik': 'prod-el-2',
  'marshall': 'prod-el-2',
  'sony': 'prod-el-1',
  'anker': 'prod-el-4',
  'elektronika': 'Elektronika',

  'soat': ['prod-el-3', 'prod-sp-3'],
  'smartwatch': ['prod-el-3', 'prod-sp-3'],
  'garmin': 'prod-sp-3',
  'apple watch': 'prod-el-3',

  'changyutgich': 'prod-hm-1',
  'dyson': 'prod-hm-1',
  'kofe': 'prod-hm-2',
  'qahva': 'prod-hm-2',
  'delonghi': 'prod-hm-2',
  'airfryer': 'prod-hm-3',
  'friturnitsa': 'prod-hm-3',
  'aerogril': 'prod-hm-3',
  'philips': 'prod-hm-3',
  'purifier': 'prod-hm-4',
  'havo tozalagich': 'prod-hm-4',
  'maishiy': 'Uy jihozlari',
  'jihoz': 'Uy jihozlari',

  'krossovka': 'prod-sp-1',
  'krasovka': 'prod-sp-1',
  'poyabzal': 'prod-sp-1',
  'nike': ['prod-sp-1', 'prod-cl-2'],
  'gantel': 'prod-sp-2',
  'bowflex': 'prod-sp-2',
  'yoga': 'prod-sp-4',
  'gilamcha': 'prod-sp-4',
  'manduka': 'prod-sp-4',
  'sport': 'Sport mahsulotlari',
  'fitnes': 'Sport mahsulotlari',
  'mashgulot': 'Sport mahsulotlari',

  'kiyim': 'Kiyim-kechak',
  'kostyum': 'prod-cl-1',
  'shim': 'prod-cl-1',
  'xudi': 'prod-cl-2',
  'fleece': 'prod-cl-2',
  'palto': 'prod-cl-3',
  'kashemir': 'prod-cl-3',
  'futbolka': 'prod-cl-4',
  'polo': 'prod-cl-4',
  'lacoste': 'prod-cl-4',

  'hamyon': 'prod-ac-1',
  'portmone': 'prod-ac-1',
  'montblanc': 'prod-ac-1',
  'kuzoynak': 'prod-ac-2',
  'ochki': 'prod-ac-2',
  'ray ban': 'prod-ac-2',
  'sumka': 'prod-ac-3',
  'ryukzak': 'prod-ac-3',
  'bagaj': 'prod-ac-3',
  'zaryadnik': 'prod-ac-4',
  'zaryadka': 'prod-ac-4',
  'adapter': 'prod-ac-4',
  'baseus': 'prod-ac-4',
  'kabel': 'prod-ac-4',
  'aksessuar': 'Aksessuarlar',

  'kitob': 'Kitoblar',
  'adabiyot': 'Kitoblar',
  'roman': 'Kitoblar',
  'badiiy': 'Kitoblar',
  'atom odatlar': 'prod-bk-1',
  'james clear': 'prod-bk-1',
  'alkimyogar': 'prod-bk-2',
  'paulo koelo': 'prod-bk-2',
  'stiv jobs': 'prod-bk-3',
  'steve jobs': 'prod-bk-3',
  'boy ota': 'prod-bk-4',
  'kiosaki': 'prod-bk-4'
};

export function searchCatalog(query: string, products: Product[]): Product[] {
  if (!query || !products || products.length === 0) return [];

  const rawNorm = normalizeUzbek(query);
  const words = rawNorm.split(/\s+/).filter(w => w.length >= 2);
  const stems = words.map(stripUzbekSuffix);

  // Price intent
  const isCheapIntent = /arzon|hamyonbop|byudjet|tejam/i.test(query);
  const isExpensiveIntent = /qimmat|premium|lyuks|flagman/i.test(query);

  // Parse budget numbers like "500 ming", "1 million", "2 mln", "500000"
  let maxBudget: number | null = null;
  const mlnMatch = query.match(/(\d+(?:[.,]\d+)?)\s*(?:million|mln)/i);
  if (mlnMatch) {
    maxBudget = parseFloat(mlnMatch[1].replace(',', '.')) * 1000000;
  } else {
    const mingMatch = query.match(/(\d+(?:[.,]\d+)?)\s*ming/i);
    if (mingMatch) {
      maxBudget = parseFloat(mingMatch[1].replace(',', '.')) * 1000;
    } else {
      const numMatch = query.match(/\b(\d{6,8})\b/);
      if (numMatch) maxBudget = parseInt(numMatch[1], 10);
    }
  }

  // Collect category or direct IDs from synonyms
  const matchedCategories = new Set<string>();
  const matchedDirectIds = new Set<string>();

  for (const [key, target] of Object.entries(CATEGORY_MAP)) {
    const normKey = normalizeUzbek(key);
    if (rawNorm.includes(normKey) || stems.includes(normKey) || words.includes(normKey)) {
      if (Array.isArray(target)) {
        target.forEach(id => matchedDirectIds.add(id));
      } else if (target.startsWith('prod-')) {
        matchedDirectIds.add(target);
      } else {
        matchedCategories.add(target.toLowerCase());
      }
    }
  }

  const hasSpecificTarget = matchedCategories.size > 0 || matchedDirectIds.size > 0;

  // Score each product
  const scored = products.map(product => {
    let score = 0;
    const pNameNorm = normalizeUzbek(product.name);
    const pDescNorm = normalizeUzbek(product.description || '');
    const pCatNorm = normalizeUzbek(product.category || '');
    const pTags = (product.tags || []).map(t => normalizeUzbek(t));

    // Direct ID match from synonym map
    if (matchedDirectIds.has(product.id)) {
      score += 200;
    }

    // Category match
    if (matchedCategories.has(pCatNorm)) {
      score += 120;
    } else if (hasSpecificTarget && matchedCategories.size > 0) {
      score -= 200;
    }

    // Check words and stems
    for (let i = 0; i < words.length; i++) {
      const w = words[i];
      const stem = stems[i];
      if (['va', 'ham', 'uchun', 'menga', 'bizga', 'bor', 'bormi', 'kerak', 'qiling', 'bering', 'tavsiya', 'yaxshi', 'arzon', 'qimmat'].includes(w)) {
        continue;
      }

      // Exact name word match
      if (pNameNorm.includes(w) || pNameNorm.includes(stem)) {
        score += 80;
      }

      // Tag match
      if (pTags.some(t => t.includes(w) || t.includes(stem))) {
        score += 50;
      }

      // Description match
      if (pDescNorm.includes(w) || pDescNorm.includes(stem)) {
        score += 25;
      }

      // Category word match
      if (pCatNorm.includes(w) || pCatNorm.includes(stem)) {
        score += 40;
      }
    }

    // Budget match bonus / penalty
    if (maxBudget) {
      if (product.price <= maxBudget) {
        score += 60;
      } else {
        score -= 200;
      }
    }

    // Popularity/Rating tiebreaker
    score += (product.rating || 4.5) * 2;

    return { product, score };
  });

  // Filter to positive matches
  let matches = scored.filter(item => item.score > 30);

  if (matches.length === 0) {
    matches = scored.filter(item => item.score > 10);
  }

  // If user asked for cheap items, sort filtered matches by price ascending
  if (isCheapIntent && matches.length > 0) {
    matches.sort((a, b) => a.product.price - b.product.price);
    return matches.slice(0, 4).map(m => m.product);
  }

  // If user asked for expensive items, sort filtered matches by price descending
  if (isExpensiveIntent && matches.length > 0) {
    matches.sort((a, b) => b.product.price - a.product.price);
    return matches.slice(0, 4).map(m => m.product);
  }

  // Default: sort by highest score
  matches.sort((a, b) => b.score - a.score);

  return matches.slice(0, 4).map(m => m.product);
}

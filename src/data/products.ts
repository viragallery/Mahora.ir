export type CategoryId = 'all' | 'skincare' | 'makeup' | 'perfume' | 'gifts';

export type SceneFocusId = 'overview' | 'perfume' | 'serum' | 'lipstick';

export interface Product {
  id: string;
  nameFa: string;
  nameEn: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  volume: string;
  badge?: string;
  rating: number;
  reviewsCount: number;
  shortDesc: string;
  description: string;
  image: string;
  fallbackImages: string[];
  accentHex: string;
  sceneKey?: Exclude<SceneFocusId, 'overview'>;
  specs: {
    origin: string;
    finish: string;
    suitableFor: string;
    sku: string;
  };
  highlights: string[];
  usage: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  labelEn: string;
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'all', label: 'همه محصولات', labelEn: 'All Creations' },
  { id: 'skincare', label: 'سرم و مراقبت پوست', labelEn: 'Skincare & Serums' },
  { id: 'makeup', label: 'رژلب و آرایش صورت', labelEn: 'Makeup & Lips' },
  { id: 'perfume', label: 'عطر و ادکلن لوکس', labelEn: 'Haute Parfumerie' },
  { id: 'gifts', label: 'پک‌های هدیه', labelEn: 'Gift Coffrets' },
];

export const EDITORIAL_IMAGES = {
  heroCard:
    'https://images.pexels.com/photos/36779953/pexels-photo-36779953.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  heroCardFallback:
    'https://images.pexels.com/photos/29903865/pexels-photo-29903865.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  campaignBanner:
    'https://images.pexels.com/photos/36779951/pexels-photo-36779951.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  campaignFallback:
    'https://images.pexels.com/photos/6945831/pexels-photo-6945831.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
  atelierPrimary:
    'https://images.pexels.com/photos/13817620/pexels-photo-13817620.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
  atelierSecondary:
    'https://images.pexels.com/photos/15930067/pexels-photo-15930067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
};

export const PRODUCTS: Product[] = [
  // ── سرم و مراقبت پوست (4) ──────────────────────────────────────────────
  {
    id: 'noir-gold-serum',
    nameFa: 'سرم اکسیر طلای سیاه شب',
    nameEn: 'Noir Gold Night Elixir',
    category: 'skincare',
    categoryLabel: 'سرم و مراقبت پوست',
    price: 4850000,
    compareAtPrice: 5400000,
    volume: '۳۰ میلی‌لیتر',
    badge: 'پرفروش‌ترین',
    rating: 4.9,
    reviewsCount: 184,
    shortDesc: 'بازسازی عمیق سلولی با پپتیدهای طلای ۲۴ عیار و روغن کمیاب کاملیا.',
    description:
      'فرمولاسیون ابریشمی و فوق‌غلیظ برای ساعات طلایی خواب؛ با ترکیبی از میکروذرات طلای ۲۴ عیار، رتینول کپسوله‌شده گیاهی و عصاره رز سیاه که بافت پوست را درخشان، سفت و یکدست می‌کند.',
    image:
      'https://images.pexels.com/photos/18708753/pexels-photo-18708753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/15930067/pexels-photo-15930067.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/8140898/pexels-photo-8140898.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E5B887',
    sceneKey: 'serum',
    specs: {
      origin: 'لابراتوار گراس، فرانسه',
      finish: 'ابریشمی و درخشان (بدون چربی)',
      suitableFor: 'انواع پوست، به‌ویژه پوست‌های کدر و نیازمند لیفت',
      sku: 'MH-SK-101',
    },
    highlights: [
      'پپتید طلای ۲۴ عیار بیواکتیو',
      'عصاره خالص رز سیاه و کاملیا',
      'باکوچیول ۱٪ (جایگزین ملایم رتینول)',
      'فاقد پارابن، سیلیکون سنگین و تست حیوانی',
    ],
    usage:
      'هر شب ۳ تا ۴ قطره روی پوست تمیز صورت و گردن بچکانید و با حرکات ملایم رو به بالا ماساژ دهید تا کاملاً جذب شود.',
  },
  {
    id: 'camellia-rose-serum',
    nameFa: 'سرم درخشان‌کننده کاملیا و رز',
    nameEn: 'Camellia Rose Glow Serum',
    category: 'skincare',
    categoryLabel: 'سرم و مراقبت پوست',
    price: 3690000,
    volume: '۳۰ میلی‌لیتر',
    badge: 'جدید',
    rating: 4.8,
    reviewsCount: 129,
    shortDesc: 'شفافیت شیشه‌ای و آبرسانی ۷۲ ساعته با ویتامین C پایدار و نیاسینامید.',
    description:
      'سرمی سبک با رایحه‌ای لطیف از گلبرگ‌های رز دمشقی که لک‌های سطحی را محو کرده، منافذ را ظریف‌تر نشان می‌دهد و درخششی طبیعی و مرواریدی پیش از آرایش یا به‌تنهایی به چهره می‌بخشد.',
    image:
      'https://images.pexels.com/photos/15930068/pexels-photo-15930068.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/15930073/pexels-photo-15930073.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/9774794/pexels-photo-9774794.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#D8A29A',
    specs: {
      origin: 'پاریس، فرانسه',
      finish: 'شفاف و شبنمی (Dewy)',
      suitableFor: 'پوست‌های نرمال، خشک و حساس',
      sku: 'MH-SK-102',
    },
    highlights: [
      'ویتامین C پایدار ۱۰٪ نسل جدید',
      'نیاسینامید ۵٪ برای یکدست‌سازی تناژ',
      'آب مقطر گل رز دمشقی ارگانیک',
      'آنتی‌اکسیدان محافظ در برابر آلودگی شهری',
    ],
    usage:
      'صبح و عصر پس از تونر، ۲ تا ۳ قطره روی گونه‌ها و پیشانی پخش کنید. در روتین صبح با ضدآفتاب همراه شود.',
  },
  {
    id: 'caviar-amber-cream',
    nameFa: 'کرم بازسازنده خاویار و کهربا',
    nameEn: 'Caviar & Amber Renewal Cream',
    category: 'skincare',
    categoryLabel: 'سرم و مراقبت پوست',
    price: 5950000,
    volume: '۵۰ میلی‌لیتر',
    badge: 'نسخه آتلیه',
    rating: 5.0,
    reviewsCount: 96,
    shortDesc: 'کرم مخملی ضدچروک با عصاره خاویار طلایی و سرامیدهای سه‌گانه.',
    description:
      'بافتی غنی همچون کشمیر که در تماس با گرمای پوست ذوب می‌شود. سد دفاعی پوست را عمیقاً ترمیم کرده و خطوط ریز را در کمتر از چهار هفته به شکل محسوسی کاهش می‌دهد.',
    image:
      'https://images.pexels.com/photos/13196750/pexels-photo-13196750.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/29652921/pexels-photo-29652921.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/13817617/pexels-photo-13817617.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#C9937A',
    specs: {
      origin: 'ژنو، سوئیس',
      finish: 'مخملی و ساتن',
      suitableFor: 'پوست‌های خشک، دهیدراته و بالغ',
      sku: 'MH-SK-103',
    },
    highlights: [
      'کمپلکس خاویار دریایی و اسیدهای آمینه',
      'سرامید NP / AP / EOP ترمیم‌کننده',
      'عصاره صمغ کهربای بالتیک',
      'همراه با اسپاتولای برنجی طلایی',
    ],
    usage:
      'مقدار کمی از کرم را با اسپاتولا بردارید، بین نوک انگشتان گرم کنید و صبح و شب روی صورت و گردن فشار ملایم دهید.',
  },
  {
    id: 'silk-hyaluronic-elixir',
    nameFa: 'اکسیر آبرسان هیالورونیک ابریشم',
    nameEn: 'Silk Hyaluronic Elixir',
    category: 'skincare',
    categoryLabel: 'سرم و مراقبت پوست',
    price: 3180000,
    volume: '۵۰ میلی‌لیتر',
    rating: 4.8,
    reviewsCount: 147,
    shortDesc: 'هیالورونیک اسید چهاربعدی با پروتئین ابریشم و عصاره اکالیپتوس.',
    description:
      'آبرسانی هوشمند در چهار لایه اپیدرم برای حجیم‌سازی فوری و لطافت ابریشمی پوست؛ ایده‌آل برای آب‌وهوای خشک و بازیابی شادابی پوست پس از پرواز و خستگی.',
    image:
      'https://images.pexels.com/photos/4857813/pexels-photo-4857813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/8140916/pexels-photo-8140916.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/13817620/pexels-photo-13817620.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#C5B8A5',
    specs: {
      origin: 'کیوتو و پاریس',
      finish: 'فوق‌سبک و خنک‌کننده',
      suitableFor: 'تمام انواع پوست حتی مختلط و چرب',
      sku: 'MH-SK-104',
    },
    highlights: [
      '۴ وزن مولکولی هیالورونیک اسید خالص',
      'پروتئین ابریشم هیدرولیزشده',
      'پانتنول B5 التیام‌بخش فوری',
      'جذب در کمتر از ۱۵ ثانیه بدون چسبندگی',
    ],
    usage:
      'روی پوست کمی مرطوب پس از شست‌وشو بزنید و سپس با کرم مرطوب‌کننده قفل رطوبت را کامل کنید.',
  },

  // ── رژلب و آرایش صورت (4) ──────────────────────────────────────────────
  {
    id: 'velvet-ruby-lipstick',
    nameFa: 'رژلب مخملی یاقوت سلطنتی',
    nameEn: 'Velvet Ruby Couture Lipstick',
    category: 'makeup',
    categoryLabel: 'رژلب و آرایش صورت',
    price: 2450000,
    volume: '۳٫۸ گرم',
    badge: 'امضای ماهورا',
    rating: 4.9,
    reviewsCount: 238,
    shortDesc: 'رنگدانه یاقوتی خالص با کاور یک‌ضرب، در پوکه طلایی قابل شارژ.',
    description:
      'قرمز جاودانه ماهورا با ته‌رنگ سرد و اشرافی که دندان‌ها را درخشان‌تر نشان می‌دهد. غنی‌شده با کره انبه وحشی و روغن گل سرخ برای ماندگاری ۱۲ ساعته بدون ذره‌ای خشکی.',
    image:
      'https://images.pexels.com/photos/850801/pexels-photo-850801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/14716105/pexels-photo-14716105.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/12606876/pexels-photo-12606876.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#B8324A',
    sceneKey: 'lipstick',
    specs: {
      origin: 'میلان، ایتالیا',
      finish: 'مات مخملی (Soft Velvet Matte)',
      suitableFor: 'تمام تناژهای پوستی',
      sku: 'MH-MK-201',
    },
    highlights: [
      'پیگمنت میکرونیزه با پوشش کامل در یک حرکت',
      'روغن گل سرخ و هیالورونیک اسید نرم‌کننده',
      'پوکه فلزی سنگین طلایی شامپاینی با درب آهنربایی',
      'ماندگاری تا ۱۲ ساعت بدون پخش شدن در خطوط لب',
    ],
    usage:
      'از مرکز لب بالا (کمان کوپید) به سمت گوشه‌ها بکشید. برای جلوه‌ای نرم‌تر و فرانسوی، لبه‌ها را با نوک انگشت محو کنید.',
  },
  {
    id: 'satin-nude-wardrobe',
    nameFa: 'مجموعه رژلب ساتن نود پاریسی',
    nameEn: 'Satin Nude Lip Wardrobe',
    category: 'makeup',
    categoryLabel: 'رژلب و آرایش صورت',
    price: 4150000,
    compareAtPrice: 4600000,
    volume: '۴ × ۳٫۵ گرم',
    badge: 'محبوب',
    rating: 4.8,
    reviewsCount: 112,
    shortDesc: 'چهار طیف نود و رزوود هماهنگ برای استایل روزمره تا شب‌های رسمی.',
    description:
      'گلچینی از چهار سایه پرفروش ساتن ماهورا (کشمیر بژ، رزوود گرم، هلویی شامپاینی و موکا ابریشمی) با بافتی کرمی که لب‌ها را حجیم، نرم و براق‌نما می‌کند.',
    image:
      'https://images.pexels.com/photos/7256145/pexels-photo-7256145.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/12606876/pexels-photo-12606876.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/850801/pexels-photo-850801.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#C9937A',
    specs: {
      origin: 'میلان، ایتالیا',
      finish: 'ساتن درخشان و آبرسان',
      suitableFor: 'انواع تناژهای روشن تا گندمی و برنزه',
      sku: 'MH-MK-202',
    },
    highlights: [
      '۴ رنگ مکمل با قابلیت ترکیب (Ombré)',
      'غنی‌شده با ویتامین E و موم طبیعی زنبور',
      'رایحه بسیار ظریف وانیل و شکوفه بادام',
      'ارائه در جعبه مخملی اختصاصی',
    ],
    usage:
      'به‌تنهایی یا پس از خط لب هم‌رنگ استفاده کنید؛ ترکیب دو سایه روشن و تیره جلوه‌ای سه‌بعدی به لب‌ها می‌دهد.',
  },
  {
    id: 'champagne-marble-palette',
    nameFa: 'پالت سایه چشم مرمر و شامپاین',
    nameEn: 'Champagne Marble Eye Palette',
    category: 'makeup',
    categoryLabel: 'رژلب و آرایش صورت',
    price: 3890000,
    volume: '۱۲ × ۱٫۴ گرم',
    rating: 4.9,
    reviewsCount: 164,
    shortDesc: '۱۲ سایه ابریشمی در تناژهای شامپاینی، برنز، رزگلد و اسپرسو.',
    description:
      'ترکیبی هنرمندانه از بافت‌های مات کره‌ای، ساتن مرواریدی و متالیک فویلی با قابلیت فید شدن بی‌نقص و بدون ریزش، الهام‌گرفته از انعکاس نور غروب بر سنگ مرمر.',
    image:
      'https://images.pexels.com/photos/4938512/pexels-photo-4938512.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/2536009/pexels-photo-2536009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/4938515/pexels-photo-4938515.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E5B887',
    specs: {
      origin: 'پاریس، فرانسه',
      finish: 'مات، ساتن و متالیک فویلی',
      suitableFor: 'چشم‌های حساس و استفاده‌کنندگان لنز',
      sku: 'MH-MK-203',
    },
    highlights: [
      'آسیاب سه‌مرحله‌ای برای نرمی کشمیری',
      'فاقد تالک و مواد محرک چشم',
      'آینه تمام‌قد شفاف با قاب رزگلد',
      'ماندگاری ۱۶ ساعته بدون جمع شدن در پلک',
    ],
    usage:
      'سایه‌های مات را با براش نرم در کریس پلک فید کنید و رنگ‌های متالیک شامپاینی را با نوک انگشت روی مرکز پلک بگذارید.',
  },
  {
    id: 'silk-luminous-powder',
    nameFa: 'پودر هایلایتر و برنزر ابریشمی',
    nameEn: 'Silk Luminous Veil Powder',
    category: 'makeup',
    categoryLabel: 'رژلب و آرایش صورت',
    price: 2980000,
    volume: '۱۰ گرم',
    badge: 'جدید',
    rating: 4.7,
    reviewsCount: 88,
    shortDesc: 'درخشش خورشیدی و بدون ذرات درشت برای برجسته‌سازی استخوان گونه.',
    description:
      'پودری پخته‌شده با میکرو‌مرواریدهای بازتاب‌دهنده نور که مانند هاله‌ای از ابریشم طلایی روی پوست می‌نشیند، بافت پوست را محو (Blur) می‌کند و در هر نوری طبیعی می‌درخشد.',
    image:
      'https://images.pexels.com/photos/7256063/pexels-photo-7256063.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/2536009/pexels-photo-2536009.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/17156387/pexels-photo-17156387.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#D9AE82',
    specs: {
      origin: 'میلان، ایتالیا',
      finish: 'نورانی و مخملی (Soft-Focus Glow)',
      suitableFor: 'انواع پوست',
      sku: 'MH-MK-204',
    },
    highlights: [
      'میکرو‌مرواریدهای طبیعی بدون اکلیل درشت',
      'فرمولاسیون تنفس‌پذیر و غیرکومدوژنیک',
      'قابل استفاده روی گونه، ترقوه و پلک',
      'حاوی اسکوالان گیاهی برای جلوگیری از خشکی',
    ],
    usage:
      'با براش بادبزنی یا پفی روی نقاط برجسته صورت (بالای گونه، تیغه بینی و بالای لب) به‌آرامی بکشید.',
  },

  // ── عطر و ادکلن لوکس (4) ──────────────────────────────────────────────
  {
    id: 'mahora-lor-edp',
    nameFa: 'ادوپرفیوم ماهورا لور اورجینال',
    nameEn: "Mahora L'Or Extrait de Parfum",
    category: 'perfume',
    categoryLabel: 'عطر و ادکلن لوکس',
    price: 9400000,
    compareAtPrice: 10200000,
    volume: '۱۰۰ میلی‌لیتر',
    badge: 'شاهکار برند',
    rating: 5.0,
    reviewsCount: 312,
    shortDesc: 'رایحه‌ای فراموش‌نشدنی از ترنج طلایی، یاس شب‌بو، کهربا و چوب صندل.',
    description:
      'عطر امضای خانه ماهورا با غلظت ۳۰٪ اکستریت؛ در شیشه کریستال تراش‌خورده با درب فلوت‌دار طلای شامپاینی. خط بویی کاریزماتیک، گرم و اشرافی که تا ۲۴ ساعت بر پوست و لباس می‌ماند.',
    image:
      'https://images.pexels.com/photos/13882813/pexels-photo-13882813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/11711808/pexels-photo-11711808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/37468242/pexels-photo-37468242.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E5B887',
    sceneKey: 'perfume',
    specs: {
      origin: 'گراس، فرانسه',
      finish: 'غلظت Extrait de Parfum (۳۰٪)',
      suitableFor: 'یونیسکس — چهار فصل و مجالس ویژه',
      sku: 'MH-PF-301',
    },
    highlights: [
      'نت آغازین: ترنج کالابریا، زعفران سرخ، فلفل صورتی',
      'نت میانی: یاس سامباک، شکوفه پرتقال، زنبق فلورانس',
      'نت پایه: کهربای طلایی، صندل میسور، وانیل ماداگاسکار',
      'ماندگاری بالای ۱۸ ساعت با پخش بوی چشمگیر',
    ],
    usage:
      'از فاصله ۱۵ سانتی‌متری روی نقاط نبض (مچ دست، پشت گوش و گردن) اسپری کنید و از مالیدن مچ‌ها به هم بپرهیزید.',
  },
  {
    id: 'rose-de-damas-extrait',
    nameFa: 'اکستریت رز دمشقی و مشک سپید',
    nameEn: 'Rose de Damas Extrait',
    category: 'perfume',
    categoryLabel: 'عطر و ادکلن لوکس',
    price: 7850000,
    volume: '۷۵ میلی‌لیتر',
    badge: 'پرفروش‌ترین',
    rating: 4.9,
    reviewsCount: 198,
    shortDesc: 'شعری لطیف از هزار گلبرگ رز دمشقی، لیچی صورتی و مشک ابریشمی.',
    description:
      'تقطیرشده در سپیده‌دم از تازه‌ترین رزهای دمشقی؛ عطری زنانه، مدرن و شاعرانه با تعادلی بی‌نقص میان طراوت میوه‌ای و گرمای پودری مشک سپید و چوب کشمیر.',
    image:
      'https://images.pexels.com/photos/13875786/pexels-photo-13875786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/34113440/pexels-photo-34113440.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/13882813/pexels-photo-13882813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#D89BA4',
    specs: {
      origin: 'گراس، فرانسه',
      finish: 'غلظت Eau de Parfum Intense (۲۴٪)',
      suitableFor: 'زنانه — بهار، پاییز و دیدارهای عاشقانه',
      sku: 'MH-PF-302',
    },
    highlights: [
      'نت آغازین: لیچی تازه، گلابی ناشی، فلفل صورتی',
      'نت میانی: رز دمشقی، صدتومانی صورتی، مگنولیا',
      'نت پایه: مشک سپید، چوب کشمیر، کهربای شفاف',
      'افشانه پودری فوق‌ریز با پخش یکنواخت',
    ],
    usage:
      'دو پاف روی گردن و یک پاف روی شال یا موها (از فاصله ۳۰ سانتی‌متری) هاله‌ای لطیف در طول روز ایجاد می‌کند.',
  },
  {
    id: 'ambre-oud-blanc',
    nameFa: 'ادوپرفیوم کهربا و عود سپید',
    nameEn: 'Ambre & Oud Blanc',
    category: 'perfume',
    categoryLabel: 'عطر و ادکلن لوکس',
    price: 8600000,
    volume: '۱۰۰ میلی‌لیتر',
    rating: 4.9,
    reviewsCount: 151,
    shortDesc: 'وقار عود سپید دودی در آغوش صمغ کهربا، هل سبز و چرم جیر.',
    description:
      'تفسیری معاصر و روشن از عود شرقی؛ بدون سنگینی گزنده، با درخشش هل سبز و نرمی جیر کرمی. انتخابی بی‌بدیل برای کسانی که به دنبال امضای بویایی متمایز و مرموز هستند.',
    image:
      'https://images.pexels.com/photos/11216317/pexels-photo-11216317.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/37468242/pexels-photo-37468242.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/11711808/pexels-photo-11711808.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#C88E55',
    specs: {
      origin: 'پاریس، فرانسه',
      finish: 'غلظت Eau de Parfum (۲۲٪)',
      suitableFor: 'یونیسکس — شب‌های خنک و رسمی',
      sku: 'MH-PF-303',
    },
    highlights: [
      'نت آغازین: هل سبز گواتمالا، کندر عمانی',
      'نت میانی: عود سپید لائوس، لابدانوم، رز تیره',
      'نت پایه: کهربای کهنه، جیر نرم، دانه تونکا',
      'خوابانده‌شده به مدت ۸ هفته در خمره‌های شیشه‌ای',
    ],
    usage:
      'روی پوست مرطوب‌شده با لوسیون بدون بو اسپری کنید تا عمق نت‌های چوبی و کهربایی دوچندان شود.',
  },
  {
    id: 'safran-vanille-royale',
    nameFa: 'پرفیوم نیش زعفران و وانیل رویال',
    nameEn: 'Safran & Vanille Royale',
    category: 'perfume',
    categoryLabel: 'عطر و ادکلن لوکس',
    price: 8950000,
    volume: '۱۰۰ میلی‌لیتر',
    badge: 'نسخه محدود',
    rating: 4.9,
    reviewsCount: 94,
    shortDesc: 'ادای احترام به طلای سرخ ایران در پیوندی مخملی با وانیل بوربون.',
    description:
      'عطری سلطنتی و اعتیادآور با الهام از کاخ‌های آینه‌کاری‌شده ایرانی؛ زعفران نگین قائنات با گرمای وانیل دودی، پرالین و چوب سدر اطلس ترکیب شده تا حضوری شاهانه بسازد.',
    image:
      'https://images.pexels.com/photos/37468240/pexels-photo-37468240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/37468242/pexels-photo-37468242.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/13882813/pexels-photo-13882813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E0AE6B',
    specs: {
      origin: 'گراس — الهام‌گرفته از ایران',
      finish: 'غلظت Extrait (۲۸٪)',
      suitableFor: 'یونیسکس — پاییز، زمستان و مهمانی‌ها',
      sku: 'MH-PF-304',
    },
    highlights: [
      'نت آغازین: زعفران خراسان، نارنگی تلخ، دارچین سیلان',
      'نت میانی: وانیل بوربون، بادام بو داده، بنفشه',
      'نت پایه: سدر اطلس، بنزوئین، مشک گرم',
      'تولید شماره‌گذاری‌شده در تیراژ محدود سالانه',
    ],
    usage:
      'تنها ۱ تا ۲ پاف برای خلق خط بویی غنی و ماندگار در تمام طول شب کافی است.',
  },

  // ── پک‌های هدیه (4) ────────────────────────────────────────────────────
  {
    id: 'niche-fragrance-coffret',
    nameFa: 'باکس هدیه کلکسیون عطرهای نیش',
    nameEn: 'Niche Fragrance Discovery Coffret',
    category: 'gifts',
    categoryLabel: 'پک‌های هدیه',
    price: 6750000,
    compareAtPrice: 7600000,
    volume: '۳ × ۳۰ میلی‌لیتر',
    badge: 'ویژه هدیه',
    rating: 5.0,
    reviewsCount: 132,
    shortDesc: 'سه عطر پرفروش ماهورا در جعبه کلکسیونی با روبان ابریشمی طلایی.',
    description:
      'هدیه‌ای بی‌نظیر برای دوستداران رایحه‌های خاص؛ شامل سه شیشه مسافرتی لوکس از ماهورا لور، رز دمشقی و عود سپید، همراه با کارت تبریک دست‌نویس و کاغذ کادوی اختصاصی موم‌مهرشده.',
    image:
      'https://images.pexels.com/photos/7670692/pexels-photo-7670692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/29611516/pexels-photo-29611516.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/5632327/pexels-photo-5632327.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E5B887',
    specs: {
      origin: 'بسته‌بندی دستی آتلیه ماهورا',
      finish: 'جعبه هاردباکس مگنتی با طلاکوب',
      suitableFor: 'هدیه تولد، سالگرد و مناسبت‌های لوکس',
      sku: 'MH-GF-401',
    },
    highlights: [
      'شامل ۳ عطر ۳۰ میل با افشانه فلزی',
      'کارت پیام اختصاصی با خطاطی طلایی رایگان',
      'روبان ساتن شامپاینی و مهر مومی ماهورا',
      'صرفه‌جویی ۱۲٪ نسبت به خرید تکی',
    ],
    usage:
      'امکان ثبت متن دلخواه روی کارت هدیه در مرحله نهایی سفارش وجود دارد.',
  },
  {
    id: 'golden-ritual-gift-set',
    nameFa: 'پک هدیه آیین مراقبت طلایی',
    nameEn: 'Golden Ritual Skincare Set',
    category: 'gifts',
    categoryLabel: 'پک‌های هدیه',
    price: 7900000,
    compareAtPrice: 8900000,
    volume: 'ست ۴ عددی کامل',
    badge: 'پیشنهاد ویژه',
    rating: 4.9,
    reviewsCount: 108,
    shortDesc: 'روتین کامل درخشش و جوانسازی: شوینده، سرم طلا، کرم خاویار و رولر.',
    description:
      'یک تجربه اسپا پنج‌ستاره در خانه؛ این جعبه چهارپارچه تمام مراحل پاکسازی، تغذیه و لیفت پوست را با فرمول‌های گیاهی و لوکس ماهورا در کنار سنگ ماساژور کوارتز فراهم می‌کند.',
    image:
      'https://images.pexels.com/photos/29611533/pexels-photo-29611533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/5632327/pexels-photo-5632327.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/7670692/pexels-photo-7670692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#C9937A',
    specs: {
      origin: 'فرانسه و سوئیس',
      finish: 'جعبه هدیه فصل با بستر مخمل',
      suitableFor: 'انواع پوست — روتین صبح و شب',
      sku: 'MH-GF-402',
    },
    highlights: [
      'سرم اکسیر طلا ۳۰ میل + کرم بازسازنده ۳۰ میل',
      'بالم پاک‌کننده رز ۵۰ میل + حوله موسلین ارگانیک',
      'گواشا رزکوارتز طبیعی تراش‌خورده',
      'دفترچه راهنمای آیین ماساژ صورت ماهورا',
    ],
    usage:
      'طبق ترتیب شماره‌گذاری‌شده داخل جعبه، ابتدا پاکسازی، سپس سرم و ماساژ گواشا و در پایان کرم مرطوب‌کننده استفاده شود.',
  },
  {
    id: 'rose-bloom-couture-box',
    nameFa: 'جعبه هدیه شکوفه رز و زیبایی',
    nameEn: 'Rose Bloom Couture Box',
    category: 'gifts',
    categoryLabel: 'پک‌های هدیه',
    price: 5400000,
    volume: 'ست ۳ عددی',
    rating: 4.8,
    reviewsCount: 79,
    shortDesc: 'هارمونی دل‌انگیز سرم کاملیا رز، رژلب مخملی و شمع معطر دست‌ساز.',
    description:
      'طراحی‌شده برای لحظات لطیف و به‌یادماندنی؛ ترکیبی از محبوب‌ترین محصولات رزگلد ماهورا به همراه شمع موم سویا با رایحه رز دمشقی و وانیل که فضای خانه را معطر می‌کند.',
    image:
      'https://images.pexels.com/photos/17511748/pexels-photo-17511748.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/5632357/pexels-photo-5632357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/29611533/pexels-photo-29611533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#D8A29A',
    specs: {
      origin: 'آتلیه ماهورا',
      finish: 'بسته‌بندی گل‌آرایی‌شده رزگلد',
      suitableFor: 'هدیه روز زن، ولنتاین و سپاسگزاری',
      sku: 'MH-GF-403',
    },
    highlights: [
      'سرم درخشان‌کننده کاملیا و رز ۳۰ میل',
      'رژلب ساتن رزوود سایز اصلی',
      'شمع معطر دست‌ریز ۱۲۰ گرمی (۳۵ ساعت سوخت)',
      'بسته‌بندی آماده اهدای مستقیم',
    ],
    usage:
      'شمع را در اولین استفاده حداقل دو ساعت روشن بگذارید تا سطح موم کاملاً یکنواخت ذوب شود.',
  },
  {
    id: 'mahora-bridal-atelier-set',
    nameFa: 'ست هدیه کامل عروس ماهورا',
    nameEn: 'Mahora Bridal Atelier Trunk',
    category: 'gifts',
    categoryLabel: 'پک‌های هدیه',
    price: 12800000,
    compareAtPrice: 14500000,
    volume: 'ست ۶ عددی سلطنتی',
    badge: 'نسخه محدود',
    rating: 5.0,
    reviewsCount: 64,
    shortDesc: 'کامل‌ترین کلکسیون زیبایی، عطر و مراقبت پوست در صندوقچه طلاکوب.',
    description:
      'باشکوه‌ترین هدیه خانه ماهورا برای عروس و مناسبت‌های جاودانه؛ شش محصول سایز اصلی از برترین آفرینش‌های عطر، آرایش و مراقبت پوست در صندوقچه دوتبقه با آینه داخلی و پلاک حکاکی.',
    image:
      'https://images.pexels.com/photos/5632357/pexels-photo-5632357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    fallbackImages: [
      'https://images.pexels.com/photos/29611516/pexels-photo-29611516.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
      'https://images.pexels.com/photos/7670692/pexels-photo-7670692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800',
    ],
    accentHex: '#E5B887',
    specs: {
      origin: 'آتلیه مرکزی ماهورا — پاریس',
      finish: 'صندوقچه چرم وگان مشکی با یراق طلایی',
      suitableFor: 'هدیه عروس، سالگرد ازدواج و کلکسیونرها',
      sku: 'MH-GF-404',
    },
    highlights: [
      'ادوپرفیوم ماهورا لور ۱۰۰ میل + عطر جیبی ۱۵ میل',
      'سرم طلای سیاه + کرم خاویار سایز اصلی',
      'رژلب یاقوت سلطنتی + پودر هایلایتر ابریشمی',
      'ارسال رایگان VIP با پیک اختصاصی و بیمه کامل',
    ],
    usage:
      'همراه با گواهی اصالت شماره‌دار و کارت مشاوره اختصاصی رایگان با متخصص پوست ماهورا.',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'نیلوفر فرهمند',
    city: 'تهران — نیاوران',
    product: 'ادوپرفیوم ماهورا لور',
    rating: 5,
    quote:
      'بسته‌بندی، سنگینی شیشه کریستال و ماندگاری رایحه دقیقاً در سطح مزون‌های نیش پاریس است. هر جا می‌روم درباره نام عطرم سؤال می‌کنند.',
  },
  {
    id: 't2',
    name: 'سارا کیانی',
    city: 'شیراز',
    product: 'سرم اکسیر طلای سیاه شب',
    rating: 5,
    quote:
      'بعد از سه هفته استفاده، صبح‌ها پوستم شفافیت و نرمی عجیبی دارد. بافتش اصلاً چرب نیست و بوی ملایم رز سیاه آن آرامش‌بخش‌ترین بخش شب من است.',
  },
  {
    id: 't3',
    name: 'پردیس رادمنش',
    city: 'اصفهان',
    product: 'باکس هدیه کلکسیون عطرهای نیش',
    rating: 5,
    quote:
      'برای سالگرد ازدواج سفارش دادم؛ کارت دست‌نویس، مهر مومی طلایی و سرعت ارسال VIP فراتر از تصورم بود. ماهورا واقعاً معنای لوکس بودن را می‌فهمد.',
  },
];

export const FREE_SHIPPING_THRESHOLD = 5000000;

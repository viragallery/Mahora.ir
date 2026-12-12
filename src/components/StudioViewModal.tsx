import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Box,
  Check,
  Minus,
  Moon,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
  Sun,
  Sunset,
  Truck,
  X,
} from 'lucide-react';
import type { Product, SceneFocusId } from '../data/products';
import { formatRating, formatToman, toPersianDigits } from '../utils/format';
import { SmartImage } from './SmartImage';

type StudioLight = 'daylight' | 'warm' | 'night';
type InfoTab = 'highlights' | 'specs' | 'usage';

interface StudioViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, sourceEl?: HTMLElement | null) => void;
  onViewIn3D?: (sceneKey: Exclude<SceneFocusId, 'overview'>) => void;
}

const LIGHT_CONFIG: Record<
  StudioLight,
  {
    label: string;
    icon: React.ReactNode;
    backdrop: string;
    overlay: string;
    imgFilter: string;
    kelvin: string;
    dark: boolean;
  }
> = {
  daylight: {
    label: 'نور روز',
    icon: <Sun className="h-3.5 w-3.5" />,
    backdrop: 'radial-gradient(circle at 50% 30%, #FCF9F3 0%, #E9E1D4 58%, #CFC3B0 100%)',
    overlay: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.35), transparent 60%)',
    imgFilter: 'brightness(1.05) contrast(1.02) saturate(1.02)',
    kelvin: '۵۶۰۰K',
    dark: false,
  },
  warm: {
    label: 'نور گرم',
    icon: <Sunset className="h-3.5 w-3.5" />,
    backdrop: 'radial-gradient(circle at 50% 35%, #F6EADA 0%, #DFC9AC 58%, #B99B78 100%)',
    overlay: 'radial-gradient(circle at 70% 25%, rgba(255,226,180,0.35), transparent 60%)',
    imgFilter: 'brightness(1.02) contrast(1.05) sepia(0.12) saturate(1.1)',
    kelvin: '۳۲۰۰K',
    dark: false,
  },
  night: {
    label: 'حالت شب',
    icon: <Moon className="h-3.5 w-3.5" />,
    backdrop: 'radial-gradient(circle at 50% 40%, #3A3238 0%, #221D24 58%, #0F0C11 100%)',
    overlay:
      'radial-gradient(circle at 50% 15%, rgba(180,196,240,0.16), transparent 58%), radial-gradient(circle at 50% 85%, rgba(217,190,151,0.16), transparent 55%)',
    imgFilter: 'brightness(0.9) contrast(1.14) saturate(0.96)',
    kelvin: '۲۴۰۰K',
    dark: true,
  },
};

const LOUPE_RADIUS = 82;

export const StudioViewModal: React.FC<StudioViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onViewIn3D,
}) => {
  const [light, setLight] = useState<StudioLight>('warm');
  const [zoomEnabled, setZoomEnabled] = useState(true);
  const [zoomFactor, setZoomFactor] = useState(2.8);
  const [lens, setLens] = useState({ visible: false, px: 0, py: 0, stageW: 320, stageH: 400 });
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [tab, setTab] = useState<InfoTab>('highlights');
  const [qty, setQty] = useState(1);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!product) return;
    setActiveImgIdx(0);
    setQty(1);
    setTab('highlights');
    setLight('warm');
    setLens((l) => ({ ...l, visible: false }));

    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  const gallery = useMemo(() => {
    if (!product) return [];
    return Array.from(new Set([product.image, ...product.fallbackImages])).slice(0, 3);
  }, [product]);

  const currentImage = gallery[activeImgIdx] ?? product?.image ?? '';
  const lc = LIGHT_CONFIG[light];

  const updateLens = (clientX: number, clientY: number) => {
    if (!zoomEnabled || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, clientY - rect.top));
    setLens({ visible: true, px, py, stageW: rect.width, stageH: rect.height });
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`استودیوی بررسی ${product.nameFa}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl border border-ink/15 bg-bone text-ink shadow-[0_40px_120px_rgba(0,0,0,0.6)] lg:grid lg:grid-cols-12 lg:overflow-hidden"
          >
            {/* Mobile header */}
            <div className="sticky top-0 z-30 flex items-center justify-between border-b border-ink/12 bg-bone px-4 py-3 lg:hidden">
              <span className="font-fa truncate text-xs font-bold">{product.nameFa}</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage */}
            <div
              className="relative flex flex-col justify-between p-4 transition-all duration-700 sm:p-6 lg:col-span-6 lg:min-h-[610px]"
              style={{ background: lc.backdrop }}
            >
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                <div
                  className={`inline-flex items-center gap-0.5 rounded-full border p-1 backdrop-blur-md ${
                    lc.dark ? 'glass-ink text-bone' : 'glass-bone text-ink'
                  }`}
                >
                  {(Object.keys(LIGHT_CONFIG) as StudioLight[]).map((k) => {
                    const item = LIGHT_CONFIG[k];
                    const active = light === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setLight(k)}
                        className={`font-fa inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium transition-all ${
                          active
                            ? 'bg-ink text-bone'
                            : lc.dark
                              ? 'text-bone/70 hover:text-bone'
                              : 'text-ink/60 hover:text-ink'
                        }`}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  className={`inline-flex items-center gap-1 rounded-full border p-1 backdrop-blur-md ${
                    lc.dark ? 'glass-ink text-bone' : 'glass-bone text-ink'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setZoomEnabled((z) => !z);
                      setLens((l) => ({ ...l, visible: false }));
                    }}
                    className={`font-fa inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] ${
                      zoomEnabled ? 'text-bronze' : 'opacity-50'
                    }`}
                  >
                    <Search className="h-3.5 w-3.5" />
                    ذره‌بین
                  </button>
                  {zoomEnabled &&
                    [2, 2.8, 3.8].map((zf, i) => (
                      <button
                        key={zf}
                        type="button"
                        onClick={() => setZoomFactor(zf)}
                        className={`num rounded-full px-2 py-0.5 text-[10px] transition-colors ${
                          zoomFactor === zf ? 'bg-ink text-bone' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        {['۲×', '۳×', '۴×'][i]}
                      </button>
                    ))}
                </div>
              </div>

              <div className="relative my-4 flex flex-1 items-center justify-center">
                <div
                  ref={stageRef}
                  {...(zoomEnabled ? { 'data-hide-cursor': 'true' } : {})}
                  onMouseEnter={(e) => updateLens(e.clientX, e.clientY)}
                  onMouseMove={(e) => updateLens(e.clientX, e.clientY)}
                  onMouseLeave={() => setLens((l) => ({ ...l, visible: false }))}
                  onTouchMove={(e) => {
                    const t = e.touches[0];
                    if (t) updateLens(t.clientX, t.clientY);
                  }}
                  onTouchEnd={() => setLens((l) => ({ ...l, visible: false }))}
                  className="relative aspect-[4/5] w-full max-w-[350px] select-none overflow-hidden border border-ink/10 shadow-[0_25px_70px_rgba(0,0,0,0.22)]"
                >
                  <SmartImage
                    src={currentImage}
                    fallbackSrcs={product.fallbackImages}
                    fallbackTitle="MAHORA"
                    fallbackSubtitle={product.nameEn.toUpperCase()}
                    accentHex={product.accentHex}
                    alt={product.nameFa}
                    tone={lc.dark ? 'dark' : 'light'}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover transition-[filter] duration-500"
                    style={{ filter: lc.imgFilter }}
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-all duration-700"
                    style={{ background: lc.overlay }}
                  />

                  {zoomEnabled && lens.visible && (
                    <div
                      dir="ltr"
                      aria-hidden="true"
                      className={`loupe-ring pointer-events-none absolute z-20 overflow-hidden rounded-full border-2 ${
                        lc.dark ? 'border-bone' : 'border-ink'
                      }`}
                      style={{
                        width: LOUPE_RADIUS * 2,
                        height: LOUPE_RADIUS * 2,
                        left: lens.px - LOUPE_RADIUS,
                        top: lens.py - LOUPE_RADIUS,
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          width: lens.stageW * zoomFactor,
                          height: lens.stageH * zoomFactor,
                          left: LOUPE_RADIUS - lens.px * zoomFactor,
                          top: LOUPE_RADIUS - lens.py * zoomFactor,
                          filter: lc.imgFilter,
                        }}
                      >
                        <SmartImage
                          src={currentImage}
                          fallbackSrcs={product.fallbackImages}
                          fallbackTitle="MAHORA"
                          alt=""
                          tone={lc.dark ? 'dark' : 'light'}
                          wrapperClassName="h-full w-full"
                          className="h-full w-full object-cover"
                          loading="eager"
                        />
                      </div>
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 38%, rgba(0,0,0,0.16) 100%)',
                          boxShadow: 'inset 0 0 20px rgba(255,255,255,0.28)',
                        }}
                      />
                      <div
                        className={`absolute left-1/2 top-1/2 h-3 w-px -translate-x-1/2 -translate-y-1/2 ${
                          lc.dark ? 'bg-bone/70' : 'bg-ink/60'
                        }`}
                      />
                      <div
                        className={`absolute left-1/2 top-1/2 h-px w-3 -translate-x-1/2 -translate-y-1/2 ${
                          lc.dark ? 'bg-bone/70' : 'bg-ink/60'
                        }`}
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {gallery.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImgIdx(i)}
                      className={`h-12 w-10 overflow-hidden border transition-all ${
                        activeImgIdx === i
                          ? 'border-ink'
                          : 'border-ink/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <SmartImage
                        src={img}
                        fallbackSrcs={product.fallbackImages}
                        alt={`نمای ${toPersianDigits(i + 1)}`}
                        tone={lc.dark ? 'dark' : 'light'}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                  {product.sceneKey && onViewIn3D && (
                    <button
                      type="button"
                      onClick={() => {
                        onViewIn3D(product.sceneKey!);
                        onClose();
                      }}
                      className={`font-fa inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] transition-colors ${
                        lc.dark
                          ? 'border-bone/25 text-bone hover:border-bone'
                          : 'border-ink/20 text-ink hover:border-ink'
                      }`}
                    >
                      <Box className="h-3.5 w-3.5" />
                      مشاهده در صحنهٔ ۳D
                    </button>
                  )}
                </div>
                <span
                  className={`micro-fa rounded-full px-3 py-1 ${
                    lc.dark ? 'bg-ink/40 text-bone/80' : 'bg-bone/70 text-ink/60'
                  }`}
                >
                  {lc.kelvin} · {zoomEnabled ? 'نشانگر را روی بافت حرکت دهید' : 'ذره‌بین خاموش'}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-6 lg:overflow-y-auto">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-bronze">
                  <span className="font-fa">{product.categoryLabel}</span>
                  {product.badge && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-ink/25" />
                      <span className="font-fa rounded-full bg-ink/[0.06] px-2.5 py-0.5 text-[11px] text-ink/70">
                        {product.badge}
                      </span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="بستن"
                  className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:bg-ink hover:text-bone lg:flex"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2 className="font-fa mt-2 text-2xl font-extrabold leading-snug sm:text-3xl">
                {product.nameFa}
              </h2>
              <p className="font-display mt-1 text-left text-sm italic tracking-wide text-ink/45" dir="ltr">
                {product.nameEn}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink/55">
                <span className="font-fa inline-flex items-center gap-1 font-medium text-ink">
                  <Star className="h-3.5 w-3.5 fill-bronze text-bronze" />
                  {formatRating(product.rating)} از ۵
                </span>
                <span className="font-fa">{toPersianDigits(product.reviewsCount)} دیدگاه</span>
                <span className="font-fa">حجم: {product.volume}</span>
              </div>

              <p className="font-fa mt-5 text-sm leading-8 text-ink/70">{product.description}</p>

              <div className="mt-6 flex items-center gap-1 border-b border-ink/15">
                {(
                  [
                    { id: 'highlights', label: 'ترکیبات و ویژگی‌ها' },
                    { id: 'specs', label: 'مشخصات فنی' },
                    { id: 'usage', label: 'نحوهٔ مصرف' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`font-fa relative px-3 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                      tab === t.id ? 'text-ink' : 'text-ink/45 hover:text-ink/75'
                    }`}
                  >
                    {t.label}
                    {tab === t.id && (
                      <motion.span
                        layoutId="studio-tab-line"
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-ink"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-4 min-h-[136px] text-sm">
                {tab === 'highlights' && (
                  <ul className="space-y-2.5">
                    {product.highlights.map((h) => (
                      <li key={h} className="font-fa flex items-start gap-2.5 text-ink/75">
                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-bone">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span className="leading-6">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {tab === 'specs' && (
                  <dl className="grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                    {[
                      { l: 'مبدأ ساخت', v: product.specs.origin },
                      { l: 'بافت / غلظت', v: product.specs.finish },
                      { l: 'مناسب برای', v: product.specs.suitableFor },
                      { l: 'کد اصالت', v: product.specs.sku, latin: true },
                    ].map((row) => (
                      <div key={row.l} className="border border-ink/12 bg-bone-2/50 p-3">
                        <dt className="micro-fa text-ink/40">{row.l}</dt>
                        <dd
                          className={`font-fa mt-1 font-medium text-ink ${
                            row.latin ? 'font-display tracking-widest' : ''
                          }`}
                          dir={row.latin ? 'ltr' : undefined}
                        >
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                {tab === 'usage' && (
                  <p className="font-fa rounded-xl border border-ink/12 bg-bone-2/50 p-4 leading-8 text-ink/70">
                    {product.usage}
                  </p>
                )}
              </div>

              <div className="mt-auto border-t border-ink/15 pt-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    {product.compareAtPrice && (
                      <p className="font-fa text-xs text-ink/35 line-through">
                        {formatToman(product.compareAtPrice)}
                      </p>
                    )}
                    <p className="font-fa text-2xl font-extrabold text-bronze">
                      {formatToman(product.price * qty)}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center rounded-full border border-ink/20 p-1">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="کاهش تعداد"
                        className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-ink/10"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="num w-8 text-center text-sm font-bold">
                        {toPersianDigits(qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(10, q + 1))}
                        aria-label="افزایش تعداد"
                        className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-ink/10"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      ref={addBtnRef}
                      type="button"
                      onClick={() => {
                        onAddToCart(product, qty, addBtnRef.current);
                        onClose();
                      }}
                      className="btn btn-ink"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span className="font-fa">افزودن به سبد خرید</span>
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-5 text-[11px] text-ink/45">
                  <span className="font-fa inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-bronze" />
                    ضمانت اصالت و سلامت فیزیکی
                  </span>
                  <span className="font-fa inline-flex items-center gap-1.5">
                    <Truck className="h-3.5 w-3.5 text-bronze" />
                    ارسال اکسپرس در بسته‌بندی لوکس
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

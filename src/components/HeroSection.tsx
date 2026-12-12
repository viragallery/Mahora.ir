import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  MahoraScene,
  type MahoraSceneHandle,
  type ProductKey3D,
  type SceneMood,
} from './three/MahoraScene';
import { Asterisk } from './MahoraLogo';
import { PRODUCTS, type Product, type SceneFocusId } from '../data/products';
import { formatToman } from '../utils/format';

interface HeroSectionProps {
  ready: boolean;
  externalFocus?: SceneFocusId | null;
  onExternalFocusConsumed?: () => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
}

const FOCUS_OPTIONS: Array<{ id: SceneFocusId; n: string; label: string }> = [
  { id: 'overview', n: '00', label: 'مجموعه' },
  { id: 'perfume', n: '01', label: 'عطر لور' },
  { id: 'serum', n: '02', label: 'سرم طلا' },
  { id: 'lipstick', n: '03', label: 'رژ یاقوت' },
];

const MOOD_OPTIONS: Array<{ id: SceneMood; label: string; swatch: string }> = [
  { id: 'ink', label: 'استودیوی شب', swatch: '#0A0A0B' },
  { id: 'porcelain', label: 'نور روز پرسلان', swatch: '#EDE7DC' },
  { id: 'noir', label: 'شب مخملی', swatch: '#2A1218' },
];

const INDEX_ITEMS: Array<{ key: ProductKey3D; n: string }> = [
  { key: 'perfume', n: '01' },
  { key: 'serum', n: '02' },
  { key: 'lipstick', n: '03' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready,
  externalFocus,
  onExternalFocusConsumed,
  onInspectProduct,
  onAddToCart,
}) => {
  const sceneRef = useRef<MahoraSceneHandle | null>(null);
  const hotspotRefs = useRef<Partial<Record<ProductKey3D, HTMLButtonElement | null>>>({});
  const [focus, setFocus] = useState<SceneFocusId>('overview');
  const [mood, setMood] = useState<SceneMood>('ink');
  const [hoveredKey, setHoveredKey] = useState<ProductKey3D | null>(null);

  const light = mood === 'porcelain';

  useEffect(() => {
    if (externalFocus) {
      setFocus(externalFocus);
      onExternalFocusConsumed?.();
    }
  }, [externalFocus, onExternalFocusConsumed]);

  const focusedProduct = useMemo(() => {
    const key = focus !== 'overview' ? focus : hoveredKey;
    if (!key) return null;
    return PRODUCTS.find((p) => p.sceneKey === key) ?? null;
  }, [focus, hoveredKey]);

  const ink = light ? 'text-ink' : 'text-bone';

  return (
    <section
      id="hero"
      className={`relative flex min-h-[100svh] w-full flex-col overflow-hidden transition-colors duration-700 ${
        light ? 'bg-bone text-ink' : 'bg-ink text-bone'
      }`}
    >
      <MahoraScene
        ref={sceneRef}
        focus={focus}
        mood={mood}
        onSelectProduct={setFocus}
        onHoverProduct={setHoveredKey}
        hotspotRefs={hotspotRefs}
      />

      {/* Adaptive readability scrim */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          light
            ? 'bg-gradient-to-l from-bone/95 via-bone/45 to-transparent'
            : 'bg-gradient-to-l from-ink/92 via-ink/36 to-transparent'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-40 ${
          light
            ? 'bg-gradient-to-t from-bone via-bone/40 to-transparent'
            : 'bg-gradient-to-t from-ink via-ink/40 to-transparent'
        }`}
      />

      {/* Editorial hairline frame with crop marks */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-3 z-[6] hidden border sm:block lg:inset-5 ${
          light ? 'border-ink/12' : 'border-bone/12'
        }`}
      >
        <span className={`corner-mark -top-px -right-px border-t border-r ${ink}`} />
        <span className={`corner-mark -top-px -left-px border-t border-l ${ink}`} />
        <span className={`corner-mark -bottom-px -right-px border-b border-r ${ink}`} />
        <span className={`corner-mark -bottom-px -left-px border-b border-l ${ink}`} />
      </div>

      {/* Vertical masthead rail */}
      <div
        className={`pointer-events-none absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-5 2xl:flex ${
          light ? 'text-ink/45' : 'text-bone/45'
        }`}
      >
        <span className="vertical-rl label">Maison de Beauté · Paris</span>
        <span className={`h-16 w-px ${light ? 'bg-ink/20' : 'bg-bone/20'}`} />
        <Asterisk className="h-4 w-4 text-champagne" spin />
        <span className="vertical-rl label">Édition MMXXVI</span>
      </div>

      {/* Main editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 items-start px-6 pb-44 pt-28 sm:px-10 lg:items-center lg:px-16 lg:pb-40 lg:pt-32">
        <motion.div
          className="max-w-[560px] text-right"
          initial={{ opacity: 0, y: 26 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Chapter eyebrow */}
          <div className={`flex items-center gap-3 ${light ? 'text-ink/60' : 'text-bone/60'}`}>
            <span className="num text-xs text-bronze">CH. 01</span>
            <span className={`h-px w-8 ${light ? 'bg-ink/25' : 'bg-bone/25'}`} />
            <span className="label">L&apos;Atelier · La Collection</span>
            <Asterisk className="h-3 w-3 text-champagne" spin />
          </div>

          <h1 className="font-fa mt-6 text-[clamp(2.5rem,5.4vw,4.9rem)] font-extrabold leading-[1.14] tracking-tight">
            آیینِ <span className={light ? 'outline-ink' : 'outline-bone'}>درخشش</span>
            <br />
            در خانهٔ ماهورا
          </h1>

          <p className="font-display mt-3 text-lg italic opacity-65 sm:text-xl">
            L&apos;art de la lumière, depuis 1998
          </p>

          <p
            className={`font-fa mt-5 max-w-lg text-sm leading-8 sm:text-[15px] ${
              light ? 'text-ink/70' : 'text-bone/70'
            }`}
          >
            پیوندی شاعرانه میان عطرهای اکستریت گراس، سرم‌های ورق طلای ۲۴ عیار و آرایش مخملی.
            ویترین سه‌بعدی را بچرخانید، هر شیشه را از نزدیک ببینید و آیین زیبایی خود را بسازید.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              data-magnetic
              className={`btn ${light ? 'btn-ink' : 'btn-bone'}`}
            >
              <span className="font-fa">کشف کلکسیون</span>
              <ArrowLeft className="arrow h-4 w-4" />
            </a>
            <button
              type="button"
              data-magnetic
              onClick={() => {
                const target = focusedProduct ?? PRODUCTS.find((p) => p.id === 'mahora-lor-edp');
                if (target) onInspectProduct(target);
              }}
              className={`btn ${light ? 'btn-line-ink' : 'btn-line-bone'}`}
            >
              <Eye className="h-4 w-4" />
              <span className="font-fa">استودیوی ذره‌بین</span>
            </button>
          </div>

          {/* Micro metrics */}
          <div
            className={`mt-9 hidden max-w-lg grid-cols-3 gap-4 border-t pt-4 sm:grid ${
              light ? 'border-ink/15' : 'border-bone/15'
            }`}
          >
            {[
              { v: '۳۰٪', l: 'اکستریت خالص', s: 'Extrait de Parfum' },
              { v: '۲۴K', l: 'ورق طلای کالیبره', s: 'Feuille d’Or' },
              { v: 'گراس', l: 'مبدأ عطرسازی', s: 'Grasse, France' },
            ].map((m) => (
              <div key={m.l}>
                <p className={`num text-xl ${light ? 'text-bronze' : 'text-champagne'}`}>{m.v}</p>
                <p className="font-fa mt-0.5 text-[11px] font-medium opacity-80">{m.l}</p>
                <p className="label-sm mt-0.5 opacity-40">{m.s}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Projected 3D hotspot pins */}
      <div className="pointer-events-none absolute inset-0 z-[12] hidden overflow-hidden lg:block">
        {INDEX_ITEMS.map((item) => (
          <button
            key={item.key}
            ref={(el) => {
              hotspotRefs.current[item.key] = el;
            }}
            type="button"
            onClick={() => setFocus(item.key)}
            style={{ opacity: 0, transform: 'translate3d(-200px,-200px,0)' }}
            className={`group absolute left-0 top-0 flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 backdrop-blur-md transition-[opacity,border-color,background-color] duration-300 ${
              light
                ? 'border-ink/25 bg-bone/80 hover:border-ink/60'
                : 'border-bone/30 bg-ink/70 hover:border-champagne'
            }`}
          >
            <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-champagne text-ink">
              <span className="absolute inset-0 animate-ping rounded-full border border-champagne/70" />
              <Plus className="h-3 w-3" strokeWidth={2.5} />
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="num text-[10px] text-bronze">{item.n}</span>
              <span className="font-fa text-[11px] font-semibold">
                {PRODUCTS.find((p) => p.sceneKey === item.key)?.nameFa.split(' ').slice(0, 2).join(' ')}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Bottom dock: console + collection index */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 px-6 pb-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16 lg:pb-8">
          {/* 3D console */}
          <div className="pointer-events-auto order-2 flex flex-col items-start gap-2.5 lg:order-1">
            <div
              className={`flex flex-wrap items-center gap-2 rounded-full border p-1.5 backdrop-blur-xl ${
                light ? 'glass-bone' : 'glass-ink'
              }`}
            >
              <div className="flex items-center gap-0.5">
                {FOCUS_OPTIONS.map((opt) => {
                  const active = focus === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFocus(opt.id)}
                      className={`relative rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                        active
                          ? light
                            ? 'text-bone'
                            : 'text-ink'
                          : light
                            ? 'text-ink/65 hover:text-ink'
                            : 'text-bone/65 hover:text-bone'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-focus-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                          className={`absolute inset-0 rounded-full ${
                            light ? 'bg-ink' : 'bg-champagne'
                          }`}
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-1.5">
                        <span className="num text-[9px] opacity-60">{opt.n}</span>
                        <span className="font-fa">{opt.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className={`h-5 w-px ${light ? 'bg-ink/15' : 'bg-bone/15'}`} />

              <div className="flex items-center gap-1">
                {MOOD_OPTIONS.map((m) => {
                  const active = mood === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMood(m.id)}
                      title={m.label}
                      aria-label={m.label}
                      className={`relative flex h-7 w-7 items-center justify-center rounded-full border transition-all ${
                        active
                          ? 'border-champagne'
                          : light
                            ? 'border-ink/15 hover:border-ink/40'
                            : 'border-bone/15 hover:border-bone/40'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full"
                        style={{ backgroundColor: m.swatch }}
                      />
                    </button>
                  );
                })}
              </div>

              <span className={`h-5 w-px ${light ? 'bg-ink/15' : 'bg-bone/15'}`} />

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => sceneRef.current?.zoomBy(0.84)}
                  aria-label="بزرگ‌نمایی"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    light ? 'hover:bg-ink/10' : 'hover:bg-bone/10'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => sceneRef.current?.zoomBy(1.18)}
                  aria-label="کوچک‌نمایی"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    light ? 'hover:bg-ink/10' : 'hover:bg-bone/10'
                  }`}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => sceneRef.current?.resetView()}
                  aria-label="بازنشانی دوربین"
                  className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    light ? 'hover:bg-ink/10' : 'hover:bg-bone/10'
                  }`}
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>
            </div>

            <p className={`font-fa px-1 text-[10px] ${light ? 'text-ink/50' : 'text-bone/50'}`}>
              بکشید برای چرخش · کلیک روی محصول برای تمرکز · Shift + اسکرول برای زوم
            </p>
          </div>

          {/* Collection index strip */}
          <div className="pointer-events-auto order-1 hidden lg:order-2 lg:block">
            <div
              className={`flex items-stretch divide-x border backdrop-blur-xl ${
                light
                  ? 'divide-ink/12 border-ink/12 bg-bone/55'
                  : 'divide-bone/12 border-bone/12 bg-ink/45'
              }`}
            >
              {INDEX_ITEMS.map((item) => {
                const product = PRODUCTS.find((p) => p.sceneKey === item.key);
                if (!product) return null;
                const active = focus === item.key;
                return (
                  <div
                    key={item.key}
                    className={`group flex items-center gap-3 px-4 py-2 transition-colors ${
                      active ? (light ? 'bg-ink/[0.06]' : 'bg-bone/[0.06]') : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setFocus(item.key)}
                      className="text-right"
                    >
                      <span className="num block text-[10px] text-bronze">{item.n}</span>
                      <span className="font-fa block text-[11px] font-semibold leading-5">
                        {product.nameFa}
                      </span>
                      <span className="font-fa block text-[10px] opacity-55">
                        {formatToman(product.price)}
                      </span>
                    </button>
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label="بررسی محصول"
                        className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                          light
                            ? 'border-ink/20 hover:bg-ink hover:text-bone'
                            : 'border-bone/20 hover:bg-bone hover:text-ink'
                        }`}
                      >
                        <Eye className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => onAddToCart(product, e.currentTarget)}
                        aria-label="افزودن به سبد"
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-champagne text-ink transition hover:brightness-110"
                      >
                        <ShoppingBag className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className={`pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 xl:flex ${
          light ? 'text-ink/40' : 'text-bone/40'
        }`}
      >
        <span className="label-sm">Défiler</span>
        <span className={`h-10 w-px ${light ? 'bg-ink/20' : 'bg-bone/20'}`} />
      </div>

      {/* Focused product floating chip (mobile / tablet) */}
      <AnimatePresence>
        {focusedProduct && (
          <motion.div
            key={focusedProduct.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className={`pointer-events-auto absolute bottom-32 right-4 z-20 flex items-center gap-2 rounded-full border p-1.5 pl-3 backdrop-blur-xl lg:hidden ${
              light ? 'border-ink/20 bg-bone/85' : 'border-bone/20 bg-ink/80'
            }`}
          >
            <span className="font-fa max-w-[130px] truncate text-[11px] font-semibold">
              {focusedProduct.nameFa}
            </span>
            <button
              type="button"
              onClick={() => onInspectProduct(focusedProduct)}
              aria-label="بررسی"
              className={`flex h-7 w-7 items-center justify-center rounded-full border ${
                light ? 'border-ink/20' : 'border-bone/20'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => onAddToCart(focusedProduct, e.currentTarget)}
              aria-label="افزودن"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-champagne text-ink"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setFocus('overview')}
              aria-label="بستن"
              className="flex h-7 w-7 items-center justify-center rounded-full opacity-50"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corner index */}
      <div
        className={`pointer-events-none absolute right-6 top-24 z-10 hidden items-center gap-2 lg:flex ${
          light ? 'text-ink/40' : 'text-bone/40'
        }`}
      >
        <ArrowUpRight className="h-3.5 w-3.5" />
        <span className="label-sm">N° 01 — Édition Limitée</span>
      </div>
    </section>
  );
};

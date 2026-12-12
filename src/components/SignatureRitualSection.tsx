import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Eye, Layers, Plus } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';
import { SmartImage } from './SmartImage';
import { Asterisk } from './MahoraLogo';

interface SignatureRitualSectionProps {
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
  onAddBundle: (products: Product[], sourceEl?: HTMLElement | null) => void;
}

interface RitualPreset {
  id: string;
  n: string;
  tabLabel: string;
  subtitleEn: string;
  headline: string;
  summary: string;
  productIds: string[];
  stepRoles: string[];
  metrics: Array<{ label: string; note: string; pct: number }>;
}

const RITUALS: RitualPreset[] = [
  {
    id: 'nocturnal-gold',
    n: '01',
    tabLabel: 'آیین شبانهٔ طلای ۲۴ عیار',
    subtitleEn: 'Nocturnal Cellular Renewal',
    headline: 'سه گام طلایی برای پوست شیشه‌ای و لیفت عمیق هنگام خواب',
    summary:
      'هم‌افزایی هیالورونیک اسید چهاربعدی، پپتید طلای ۲۴ عیار و سرامید خاویار؛ طراحی‌شده برای بازسازی سد دفاعی پوست در ساعات اوج ترمیم سلولی.',
    productIds: ['silk-hyaluronic-elixir', 'noir-gold-serum', 'caviar-amber-cream'],
    stepRoles: ['گام اول · آبرسانی عمقی', 'گام دوم · تغذیه با ورق طلا', 'گام سوم · قفل مخملی رطوبت'],
    metrics: [
      { label: 'افزایش شفافیت و درخشش پوست', note: 'پس از ۱۴ شب استفادهٔ منظم', pct: 94 },
      { label: 'حفظ رطوبت ۷۲ ساعتهٔ اپیدرم', note: 'سنجش کلینیکی آزمایشگاه ژنو', pct: 97 },
      { label: 'کاهش ظاهر خطوط ریز و خستگی', note: 'رضایت شرکت‌کنندگان پنل', pct: 89 },
    ],
  },
  {
    id: 'olfactory-signature',
    n: '02',
    tabLabel: 'هرم بویایی و لایه‌بندی عطر',
    subtitleEn: 'Haute Parfumerie Layering',
    headline: 'معماری رایحه: از طراوت ترنج و رز دمشقی تا وقار کهربا و عود سپید',
    summary:
      'در سنت عطرسازی گراس، لایه‌بندی دو اکستریت مکمل روی نقاط نبض، خط بویی منحصر به فرد خلق می‌کند که تنها متعلق به شخص شماست.',
    productIds: ['rose-de-damas-extrait', 'mahora-lor-edp', 'ambre-oud-blanc'],
    stepRoles: ['لایهٔ لطیف · رز دمشقی', 'قلب رایحه · ماهورا لور', 'عمق شبانه · عود سپید'],
    metrics: [
      { label: 'نت آغازین · ترنج کالابریا، زعفران سرخ و لیچی', note: 'درخشش ۱۵ دقیقهٔ نخست', pct: 90 },
      { label: 'نت میانی · یاس سامباک، رز دمشقی و زنبق فلورانس', note: 'قلب شاعرانه تا ۶ ساعت', pct: 93 },
      { label: 'نت پایه · کهربای طلایی، صندل میسور و عود سپید', note: 'ماندگاری بالای ۱۸ ساعت', pct: 98 },
    ],
  },
  {
    id: 'velvet-couture',
    n: '03',
    tabLabel: 'استایل مخملی شب‌های پاریس',
    subtitleEn: 'Velvet Soirée Maquillage',
    headline: 'تضاد خیره‌کنندهٔ چشم‌های شامپاینی درخشان و لب‌های یاقوت مخملی',
    summary:
      'امضای آرایشی مزون ماهورا برای مجالس ویژه؛ بافت‌های فوق‌سبک و میکرونیزه که زیر نور استودیو و فلاش دوربین بدون کوچک‌ترین سنگینی می‌درخشند.',
    productIds: ['champagne-marble-palette', 'silk-luminous-powder', 'velvet-ruby-lipstick'],
    stepRoles: ['چشم‌ها · سایهٔ شامپاینی', 'گونه‌ها · هالهٔ ابریشمی', 'امضای نهایی · یاقوت سلطنتی'],
    metrics: [
      { label: 'خلوص رنگدانه و کاور یک‌ضرب', note: 'آسیاب سه‌مرحله‌ای میلان', pct: 96 },
      { label: 'ماندگاری بدون خشکی یا ریزش', note: 'غنی‌شده با اسکوالان و گل سرخ', pct: 92 },
      { label: 'بازتاب نور طبیعی (Soft-Focus)', note: 'میکرومروارید بدون اکلیل درشت', pct: 95 },
    ],
  },
];

export const SignatureRitualSection: React.FC<SignatureRitualSectionProps> = ({
  onInspectProduct,
  onAddToCart,
  onAddBundle,
}) => {
  const [activeId, setActiveId] = useState(RITUALS[0].id);
  const active = useMemo(() => RITUALS.find((r) => r.id === activeId) ?? RITUALS[0], [activeId]);
  const products = useMemo(
    () =>
      active.productIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [active]
  );
  const total = useMemo(() => products.reduce((s, p) => s + p.price, 0), [products]);
  const hero = products[0];

  return (
    <section id="ritual" className="relative overflow-hidden bg-ink py-20 text-bone lg:py-28">
      <Asterisk className="pointer-events-none absolute -left-20 top-10 h-72 w-72 text-bone/[0.04] spin-slower" />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
        {/* Masthead */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-gsap-reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-bone/55">
              <span className="num text-xs text-champagne">CH. 03</span>
              <span className="h-px w-8 bg-bone/25" />
              <span className="label">L&apos;Atelier des Rituels</span>
            </div>
            <h2 className="font-fa mt-5 text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.2] tracking-tight">
              آیین‌های <span className="font-display italic font-normal text-champagne">sur-mesure</span>
            </h2>
            <p className="font-fa mt-4 max-w-xl text-sm leading-8 text-bone/60">
              سه پروتکل تخصصی که توسط متخصصان پوست و عطر ماهورا چیده شده‌اند؛ هر گام را جداگانه
              بررسی کنید یا کل آیین را یک‌جا به سبد بیفزایید.
            </p>
          </div>

          {/* Numbered ritual tabs */}
          <div data-gsap-reveal className="flex flex-col gap-1 lg:items-end">
            {RITUALS.map((r) => {
              const isActive = r.id === activeId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveId(r.id)}
                  className={`group flex items-center gap-3 border-b py-2.5 text-right transition-colors ${
                    isActive
                      ? 'border-champagne text-bone'
                      : 'border-bone/12 text-bone/45 hover:border-bone/30 hover:text-bone/80'
                  }`}
                >
                  <span className={`num text-[11px] ${isActive ? 'text-champagne' : ''}`}>{r.n}</span>
                  <span className="font-fa text-xs font-medium sm:text-sm">{r.tabLabel}</span>
                  <ArrowLeft
                    className={`h-3.5 w-3.5 transition-transform ${
                      isActive ? '-translate-x-1 text-champagne' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Ritual body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14"
          >
            {/* Visual plate */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-2 border border-bone/12" aria-hidden="true" />
                {hero && (
                  <SmartImage
                    src={hero.image}
                    fallbackSrcs={hero.fallbackImages}
                    fallbackTitle="MAHORA"
                    fallbackSubtitle={active.subtitleEn.toUpperCase()}
                    accentHex={hero.accentHex}
                    alt={hero.nameFa}
                    tone="dark"
                    wrapperClassName="relative aspect-[4/5] w-full"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/90 to-transparent p-4">
                  <div>
                    <p className="label-sm text-champagne">{active.subtitleEn}</p>
                    <p className="font-fa mt-1 text-sm font-semibold">{hero?.nameFa}</p>
                  </div>
                  <span className="num text-3xl text-bone/30">{active.n}</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="mt-8 space-y-4">
                {active.metrics.map((m, i) => (
                  <div key={m.label}>
                    <div className="mb-1.5 flex items-center justify-between gap-3">
                      <span className="font-fa text-[11px] text-bone/80">{m.label}</span>
                      <span className="num text-xs text-champagne">{toPersianDigits(m.pct)}٪</span>
                    </div>
                    <div className="h-px w-full bg-bone/12">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${m.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-px bg-gradient-to-l from-champagne to-bronze"
                      />
                    </div>
                    <p className="micro-fa mt-1 text-bone/35">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div className="lg:col-span-7">
              <h3 className="font-fa text-xl font-bold leading-9 text-bone sm:text-2xl">
                {active.headline}
              </h3>
              <p className="font-fa mt-3 text-sm leading-8 text-bone/60">{active.summary}</p>

              <div className="mt-8 border-t border-bone/15">
                {products.map((product, i) => (
                  <div
                    key={product.id}
                    className="group flex items-center gap-4 border-b border-bone/12 py-4"
                  >
                    <span className="num w-8 shrink-0 text-sm text-champagne/70">
                      {toPersianDigits(String(i + 1).padStart(2, '0'))}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="relative h-16 w-14 shrink-0 overflow-hidden"
                      aria-label={`بررسی ${product.nameFa}`}
                    >
                      <SmartImage
                        src={product.image}
                        fallbackSrcs={product.fallbackImages}
                        fallbackTitle="MAHORA"
                        alt={product.nameFa}
                        tone="dark"
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="micro-fa text-bone/40">{active.stepRoles[i]}</p>
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="font-fa mt-1 block truncate text-right text-sm font-semibold text-bone transition-colors hover:text-champagne"
                      >
                        {product.nameFa}
                      </button>
                      <p className="font-fa mt-0.5 text-[11px] text-bone/45">
                        {formatToman(product.price)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label="بررسی"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-champagne hover:text-champagne"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => onAddToCart(product, e.currentTarget)}
                        aria-label="افزودن"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-ink transition-colors hover:bg-champagne"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="label-sm text-bone/40">Le rituel complet · 3 pièces</p>
                  <p className="font-fa mt-1 text-lg font-bold text-champagne">
                    {formatToman(total)}
                  </p>
                </div>
                <button
                  type="button"
                  data-magnetic
                  onClick={(e) => onAddBundle(products, e.currentTarget)}
                  className="btn btn-bone"
                >
                  <Layers className="h-4 w-4" />
                  <span className="font-fa">افزودن کامل آیین</span>
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

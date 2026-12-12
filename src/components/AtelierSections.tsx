import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Award,
  Check,
  Gift,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { EDITORIAL_IMAGES, TESTIMONIALS, type CategoryId } from '../data/products';
import { SmartImage } from './SmartImage';
import { Asterisk, MahoraLogo } from './MahoraLogo';
import { toPersianDigits } from '../utils/format';

interface AtelierSectionsProps {
  onSelectCategory: (cat: CategoryId) => void;
}

const PILLARS = [
  {
    icon: <Leaf className="h-4 w-4" />,
    title: 'عصاره‌های خالص و کمیاب',
    desc: 'برداشت پایدار از مزارع رز دمشق، زعفران خراسان و کاملیای ژاپن؛ ۱۰۰٪ وگان و بدون تست حیوانی.',
  },
  {
    icon: <Award className="h-4 w-4" />,
    title: 'فرمولاسیون لابراتواری اروپا',
    desc: 'تولید در کارگاه‌های باسابقهٔ گراس، ژنو و میلان با بالاترین استانداردهای درماتولوژیک.',
  },
  {
    icon: <Gift className="h-4 w-4" />,
    title: 'هنر بسته‌بندی کلکسیونی',
    desc: 'هر سفارش در هاردباکس مخملی، روبان ساتن شامپاینی و مهر مومی دست‌ساز تقدیم می‌شود.',
  },
  {
    icon: <ShieldCheck className="h-4 w-4" />,
    title: 'ضمانت اصالت و مشاورهٔ VIP',
    desc: 'دارای کد اصالت قابل پیگیری و پشتیبانی اختصاصی متخصصان پوست و عطر ماهورا.',
  },
];

const CATEGORY_LINKS: Array<{ id: CategoryId; label: string; n: string }> = [
  { id: 'skincare', label: 'سرم و مراقبت پوست', n: '01' },
  { id: 'makeup', label: 'رژلب و آرایش صورت', n: '02' },
  { id: 'perfume', label: 'عطر و ادکلن لوکس', n: '03' },
  { id: 'gifts', label: 'پک‌های هدیه', n: '04' },
];

export const AtelierSections: React.FC<AtelierSectionsProps> = ({ onSelectCategory }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [quote, setQuote] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setQuote((q) => (q + 1) % TESTIMONIALS.length);
    }, 7200);
    return () => window.clearInterval(id);
  }, []);

  const jumpToCategory = (cat: CategoryId) => {
    onSelectCategory(cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const active = TESTIMONIALS[quote];

  return (
    <>
      {/* ── Philosophy / Atelier (bone) ── */}
      <section id="atelier" className="relative bg-bone py-20 text-ink lg:py-28">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Image collage */}
            <div data-gsap-reveal className="relative lg:col-span-5">
              <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden">
                <SmartImage
                  src={EDITORIAL_IMAGES.atelierPrimary}
                  fallbackSrcs={[EDITORIAL_IMAGES.atelierSecondary]}
                  fallbackTitle="MAHORA"
                  fallbackSubtitle="L'ESPRIT"
                  alt="آتلیه و فلسفهٔ زیبایی ماهورا"
                  tone="light"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-4 hidden w-40 overflow-hidden border-4 border-bone sm:block lg:-left-10">
                <SmartImage
                  src={EDITORIAL_IMAGES.atelierSecondary}
                  fallbackSrcs={[EDITORIAL_IMAGES.atelierPrimary]}
                  fallbackTitle="MAHORA"
                  alt="روغن کاملیا ماهورا"
                  tone="light"
                  wrapperClassName="aspect-[4/5] w-full"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -right-3 top-6 border border-ink/15 bg-bone/90 px-4 py-3 backdrop-blur-md">
                <p className="num text-2xl text-bronze">{toPersianDigits(98)}٪</p>
                <p className="label-sm mt-1 text-ink/50">Satisfaction</p>
              </div>
            </div>

            {/* Copy */}
            <div data-gsap-reveal className="lg:col-span-7">
              <div className="flex items-center gap-3 text-ink/55">
                <span className="num text-xs text-bronze">CH. 04</span>
                <span className="h-px w-8 bg-ink/25" />
                <span className="label">L&apos;Esprit Mahora</span>
                <Asterisk className="h-3 w-3 text-bronze" spin />
              </div>
              <h2 className="font-fa mt-5 text-[clamp(1.9rem,3.8vw,3.2rem)] font-extrabold leading-[1.25] tracking-tight">
                جایی که <span className="font-display italic font-normal">l&apos;Orient</span> با
                دانش زیبایی فرانسه پیوند می‌خورد
              </h2>
              <p className="font-fa mt-4 max-w-2xl text-sm leading-8 text-ink/65">
                «ماهورا» به معنای درخشش آرام ماه است. ما باور داریم زیبایی واقعی در شتاب نیست؛ در
                آیین‌های روزانه، لمس بافت‌های ابریشمی و رایحه‌هایی است که خاطرهٔ شما را در فضا
                ماندگار می‌کنند.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2">
                {PILLARS.map((p) => (
                  <div key={p.title} className="group bg-bone p-5 transition-colors hover:bg-bone-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-bronze transition-colors group-hover:border-bronze">
                      {p.icon}
                    </div>
                    <h3 className="font-fa mt-3.5 text-sm font-bold">{p.title}</h3>
                    <p className="font-fa mt-1.5 text-xs leading-6 text-ink/55">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials (ink) ── */}
      <section id="reviews" className="relative overflow-hidden bg-ink py-20 text-bone lg:py-28">
        <Asterisk className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 text-bone/[0.04] spin-slower" />
        <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div data-gsap-reveal>
              <div className="flex items-center gap-3 text-bone/55">
                <span className="num text-xs text-champagne">CH. 05</span>
                <span className="h-px w-8 bg-bone/25" />
                <span className="label">Chroniques de clientes</span>
              </div>
              <h2 className="font-fa mt-5 text-[clamp(1.9rem,3.8vw,3.2rem)] font-extrabold leading-tight">
                صدای <span className="font-display italic font-normal text-champagne">hôtesses</span>{' '}
                ماهورا
              </h2>
            </div>
            <div data-gsap-reveal className="flex items-center gap-4">
              <span className="num text-sm text-bone/40">
                {toPersianDigits(String(quote + 1).padStart(2, '0'))} /{' '}
                {toPersianDigits(String(TESTIMONIALS.length).padStart(2, '0'))}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setQuote((q) => (q - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="نظر قبلی"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setQuote((q) => (q + 1) % TESTIMONIALS.length)}
                  aria-label="نظر بعدی"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div data-gsap-reveal className="lg:col-span-8">
              <div className="min-h-[240px] sm:min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.blockquote
                    key={active.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-display text-4xl leading-none text-champagne/40">“</p>
                    <p className="font-fa mt-2 text-lg leading-10 text-bone/90 sm:text-2xl sm:leading-[1.9]">
                      {active.quote}
                    </p>
                    <footer className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-bone/15 pt-5">
                      <span className="font-fa text-sm font-semibold">{active.name}</span>
                      <span className="micro-fa text-bone/40">{active.city}</span>
                      <span className="micro-fa text-champagne">{active.product}</span>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setQuote(i)}
                    aria-label={`نظر ${i + 1}`}
                    className={`h-px transition-all duration-500 ${
                      i === quote ? 'w-12 bg-champagne' : 'w-6 bg-bone/20 hover:bg-bone/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div data-gsap-reveal className="lg:col-span-4">
              <div className="border border-bone/15 p-6">
                <p className="label-sm text-champagne">Le chiffre</p>
                <p className="num mt-3 text-5xl text-bone">4.9</p>
                <p className="font-fa mt-2 text-xs text-bone/55">
                  میانگین امتیاز از {toPersianDigits(1240)}+ بازخورد تأییدشده
                </p>
                <div className="mt-5 space-y-2 border-t border-bone/12 pt-4">
                  {[
                    { l: 'اصالت و کیفیت', v: 99 },
                    { l: 'بسته‌بندی و هدیه', v: 97 },
                    { l: 'سرعت ارسال VIP', v: 95 },
                  ].map((row) => (
                    <div key={row.l} className="flex items-center gap-3">
                      <span className="font-fa flex-1 text-[11px] text-bone/60">{row.l}</span>
                      <span className="h-px w-16 bg-bone/12">
                        <span
                          className="block h-px bg-champagne"
                          style={{ width: `${row.v}%` }}
                        />
                      </span>
                      <span className="num text-[10px] text-champagne">
                        {toPersianDigits(row.v)}٪
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Newsletter (bone) ── */}
      <section className="relative bg-bone py-20 text-ink lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div
            data-gsap-reveal
            className="grid grid-cols-1 items-center gap-8 border-y border-ink/15 py-12 lg:grid-cols-12 lg:py-16"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 text-ink/50">
                <span className="label">Le Cercle Privé</span>
                <Asterisk className="h-3 w-3 text-bronze" spin />
              </div>
              <h2 className="font-fa mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-tight">
                عضویت در <span className="font-display italic font-normal">cercle privé</span>
              </h2>
              <p className="font-fa mt-3 max-w-lg text-sm leading-8 text-ink/60">
                دعوت‌نامهٔ رونمایی نسخه‌های محدود، مشاورهٔ رایگان پوست و کد هدیهٔ اختصاصی را پیش
                از همه دریافت کنید.
              </p>
            </div>
            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center gap-3 border border-ink/15 px-5 py-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone">
                    <Check className="h-4 w-4" />
                  </span>
                  <p className="font-fa text-sm">به باشگاه خصوصی ماهورا خوش آمدید.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!email.trim()) return;
                    setSubscribed(true);
                    setEmail('');
                  }}
                  className="flex flex-col gap-3 sm:flex-row sm:items-end"
                >
                  <div className="flex-1">
                    <label className="label-sm text-ink/40" htmlFor="club-email">
                      Votre adresse e-mail
                    </label>
                    <input
                      id="club-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@maison.com"
                      className="field-line mt-1"
                      dir="ltr"
                    />
                  </div>
                  <button type="submit" data-magnetic className="btn btn-ink shrink-0">
                    <span className="font-fa">عضویت ویژه</span>
                    <ArrowUpRight className="arrow h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer (ink) ── */}
      <footer className="relative overflow-hidden bg-ink pt-16 text-bone">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <MahoraLogo variant="full" size="md" tone="on-dark" />
              <p className="font-fa mt-5 max-w-sm text-xs leading-7 text-bone/50">
                مزون دیجیتال زیبایی، مراقبت پوستی و عطرهای نیش. تجربه‌ای ادیتوریال از نور، اصالت
                و آیین‌های زیبایی برای خوش‌سلیقه‌ها.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <a
                  href="#hero"
                  aria-label="اینستاگرام ماهورا"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="mailto:concierge@mahora.paris"
                  aria-label="ایمیل ماهورا"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="label text-bone/40">Les Collections</h3>
              <ul className="mt-4 space-y-2.5">
                {CATEGORY_LINKS.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => jumpToCategory(c.id)}
                      className="group flex items-center gap-2 text-right"
                    >
                      <span className="num text-[10px] text-champagne/60">{c.n}</span>
                      <span className="font-fa text-xs text-bone/65 transition-colors group-hover:text-champagne">
                        {c.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="label text-bone/40">La Maison</h3>
              <ul className="mt-4 space-y-2.5">
                {[
                  { l: 'آتلیهٔ سه‌بعدی', h: '#hero' },
                  { l: 'آیین زیبایی', h: '#ritual' },
                  { l: 'فلسفهٔ ماهورا', h: '#atelier' },
                  { l: 'دیدگاه مشتریان', h: '#reviews' },
                ].map((l) => (
                  <li key={l.h}>
                    <a
                      href={l.h}
                      className="font-fa text-xs text-bone/65 transition-colors hover:text-champagne"
                    >
                      {l.l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="label text-bone/40">Le Contact</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span className="font-fa text-xs leading-6 text-bone/60">
                    تهران، خیابان فرشته، گالری مرکزی ماهورا، پلاک ۲۴
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span className="font-fa text-xs text-bone/60" dir="ltr">
                    {toPersianDigits('021 - 2264 8800')}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-champagne" />
                  <span className="font-display text-xs tracking-wider text-bone/60" dir="ltr">
                    concierge@mahora.paris
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Giant outlined wordmark */}
          <div className="select-none border-t border-bone/12 pt-8">
            <p className="font-display outline-bone whitespace-nowrap text-center text-[17vw] leading-[0.85] tracking-[0.06em]">
              MAHORA
            </p>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-bone/12 py-6 sm:flex-row">
            <p className="font-fa text-[11px] text-bone/35">
              © {toPersianDigits(1405)} خانهٔ زیبایی ماهورا — تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-5">
              <span className="label-sm text-bone/30">Grasse · Paris · Milan</span>
              <a
                href="#hero"
                data-magnetic
                aria-label="بازگشت به بالا"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-bone/20 text-bone/60 transition-colors hover:border-champagne hover:text-champagne"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

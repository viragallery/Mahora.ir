import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Asterisk, MahoraLogo } from './MahoraLogo';
import { PRODUCTS, type Product } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  cartPulse: number;
  cartButtonRef: React.RefObject<HTMLButtonElement | null>;
  onOpenCart: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onInspectProduct: (product: Product) => void;
}

const NAV = [
  { n: '01', label: 'آتلیه', href: '#hero' },
  { n: '02', label: 'کلکسیون', href: '#catalog' },
  { n: '03', label: 'آیین', href: '#ritual' },
  { n: '04', label: 'مزون', href: '#atelier' },
  { n: '05', label: 'دیدگاه', href: '#reviews' },
];

const ANNOUNCEMENTS = [
  'ارسال VIP رایگان برای سفارش‌های بالای ۵ میلیون تومان',
  'کد هدیه اولین خرید: MAHORA10 — ۱۰٪ امتیاز ویژه',
  'بسته‌بندی سلطنتی با مهر مومی و کارت خطاطی‌شده، رایگان',
];

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  cartPulse,
  cartButtonRef,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onInspectProduct,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(0);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnnouncement((a) => (a + 1) % ANNOUNCEMENTS.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (searchOpen) window.setTimeout(() => inputRef.current?.focus(), 100);
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileOpen(false);
      }
      if (
        e.key === '/' &&
        !searchOpen &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.nameFa.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Scroll progress hairline */}
        <div className="h-[2px] w-full bg-bone/10">
          <div
            ref={progressRef}
            className="h-full bg-gradient-to-l from-champagne via-bone to-bronze"
            style={{ width: '0%' }}
          />
        </div>

        {/* Rotating announcement strip */}
        <div
          className={`overflow-hidden bg-ink transition-all duration-500 ${
            scrolled ? 'h-0 opacity-0' : 'h-8 opacity-100'
          }`}
        >
          <div className="mx-auto flex h-8 max-w-[1600px] items-center justify-between px-6 lg:px-16">
            <span className="label-sm flex items-center gap-2 text-bone/55">
              <Asterisk className="h-3 w-3 text-champagne" spin />
              <AnimatePresence mode="wait">
                <motion.span
                  key={announcement}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="font-fa text-[10px] tracking-normal normal-case"
                >
                  {ANNOUNCEMENTS[announcement]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="label-sm hidden text-bone/35 sm:block">
              Grasse · Paris · Milan
            </span>
          </div>
        </div>

        {/* Masthead */}
        <div
          className={`border-b border-bone/12 bg-ink/90 backdrop-blur-xl transition-all duration-500 ${
            scrolled ? 'shadow-[0_12px_34px_rgba(0,0,0,0.4)]' : ''
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 lg:h-[74px] lg:px-16">
            <a href="#hero" data-magnetic aria-label="ماهورا — صفحه اصلی">
              <MahoraLogo variant="full" size="sm" tone="on-dark" />
            </a>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="فصل‌های مزون">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="group flex items-baseline gap-1.5 text-bone/80 transition-colors hover:text-bone"
                >
                  <span className="num text-[10px] text-champagne/70 transition-colors group-hover:text-champagne">
                    {item.n}
                  </span>
                  <span className="font-fa text-[13px] font-medium">{item.label}</span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                data-magnetic
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="جستجو"
                title="جستجو ( / )"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-bone/85 transition-colors hover:border-bone/60 hover:text-bone"
              >
                {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              </button>

              {wishlistCount > 0 && (
                <a
                  href="#catalog"
                  data-magnetic
                  aria-label="برگزیده‌ها"
                  className="hidden h-10 items-center gap-1.5 rounded-full border border-bone/20 px-3 text-xs text-bone/85 transition-colors hover:border-bone/60 sm:flex"
                >
                  <Heart className="h-3.5 w-3.5 fill-champagne text-champagne" />
                  <span className="num">{toPersianDigits(wishlistCount)}</span>
                </a>
              )}

              <motion.button
                ref={cartButtonRef}
                type="button"
                data-magnetic
                onClick={onOpenCart}
                aria-label="سبد خرید"
                animate={cartPulse > 0 ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                transition={{ duration: 0.38 }}
                className="relative flex h-10 items-center gap-2 rounded-full border border-bone/25 px-3.5 text-xs text-bone transition-colors hover:bg-bone hover:text-ink sm:px-4"
              >
                {cartPulse > 0 && (
                  <motion.span
                    key={cartPulse}
                    aria-hidden="true"
                    initial={{ opacity: 0.7, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.4 }}
                    transition={{ duration: 0.55 }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-champagne"
                  />
                )}
                <ShoppingBag className="h-4 w-4" />
                <span className="font-fa hidden sm:inline">سبد خرید</span>
                <span className="num flex h-5 min-w-5 items-center justify-center rounded-full bg-champagne px-1 text-[11px] font-semibold text-ink">
                  {toPersianDigits(cartCount)}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="باز کردن منو"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 text-bone lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Instant search panel */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mx-4 mt-2 overflow-hidden rounded-2xl bg-bone text-ink shadow-[0_30px_80px_rgba(0,0,0,0.5)] sm:mx-6 lg:mx-auto lg:max-w-3xl"
            >
              <div className="flex items-center gap-3 border-b border-ink/12 px-5 py-4">
                <Search className="h-4 w-4 text-bronze" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="جستجو در عطرها، سرم‌ها، رژلب و پک‌های هدیه…"
                  className="font-fa w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/40"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="پاک کردن"
                    className="text-ink/45 hover:text-ink"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="p-3">
                <div className="mb-2 flex items-center justify-between px-2">
                  <span className="micro-fa text-ink/45">
                    {searchQuery.trim() ? 'نتایج آنی' : 'پیشنهادهای منتخب'}
                  </span>
                  <a
                    href="#catalog"
                    onClick={() => setSearchOpen(false)}
                    className="micro-fa flex items-center gap-1 text-bronze hover:text-ink"
                  >
                    همه کلکسیون <ArrowLeft className="h-3 w-3" />
                  </a>
                </div>
                {results.length === 0 ? (
                  <p className="font-fa py-6 text-center text-sm text-ink/50">
                    محصولی با این عبارت یافت نشد.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                    {results.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onInspectProduct(item);
                          setSearchOpen(false);
                        }}
                        className="group flex items-center gap-3 rounded-xl p-2 text-right transition-colors hover:bg-ink/[0.05]"
                      >
                        <span className="num w-5 text-xs text-ink/35">
                          {toPersianDigits(String(i + 1).padStart(2, '0'))}
                        </span>
                        <SmartImage
                          src={item.image}
                          fallbackSrcs={item.fallbackImages}
                          fallbackTitle="MAHORA"
                          alt={item.nameFa}
                          tone="light"
                          wrapperClassName="h-14 w-12 shrink-0 rounded-md"
                          className="h-full w-full object-cover"
                        />
                        <span className="min-w-0 flex-1">
                          <span className="font-fa block truncate text-sm font-semibold text-ink">
                            {item.nameFa}
                          </span>
                          <span className="micro-fa block text-ink/45">{item.categoryLabel}</span>
                          <span className="font-fa mt-0.5 block text-xs font-bold text-bronze">
                            {formatToman(item.price)}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[61] flex w-[86vw] max-w-sm flex-col border-l border-bone/15 bg-ink p-6 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-bone/12 pb-5">
                <MahoraLogo variant="full" size="sm" tone="on-dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="بستن منو"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-bone/20 text-bone"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between border-b border-bone/10 py-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="num text-[11px] text-champagne/70">{item.n}</span>
                      <span className="font-fa text-base text-bone/90">{item.label}</span>
                    </span>
                    <ArrowLeft className="h-4 w-4 text-bone/30 transition-transform group-hover:-translate-x-1 group-hover:text-champagne" />
                  </a>
                ))}
              </nav>
              <div className="mt-auto border-t border-bone/12 pt-5">
                <p className="label-sm text-champagne">Cadeau de bienvenue</p>
                <p className="font-fa mt-2 text-xs leading-6 text-bone/55">
                  با کد <span className="font-display tracking-widest text-bone">MAHORA10</span> از ۱۰٪
                  امتیاز ویژه اولین خرید بهره‌مند شوید.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

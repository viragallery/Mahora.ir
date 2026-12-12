import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Eye, Heart, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductCard } from './ProductCard';
import { Asterisk } from './MahoraLogo';
import { SmartImage } from './SmartImage';

type SortOption = 'featured' | 'popular' | 'price-asc' | 'price-desc';
type ViewMode = 'grid' | 'list';

interface CatalogSectionProps {
  activeCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
}

const SORT_LABELS: Record<SortOption, string> = {
  featured: 'پیشنهاد مزون',
  popular: 'محبوب‌ترین‌ها',
  'price-asc': 'ارزان‌ترین',
  'price-desc': 'گران‌ترین',
};

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  wishlistIds,
  onToggleWishlist,
  onInspectProduct,
  onAddToCart,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [view, setView] = useState<ViewMode>('grid');
  const [onlyWishlist, setOnlyWishlist] = useState(false);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const counts = useMemo(() => {
    const map: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      skincare: 0,
      makeup: 0,
      perfume: 0,
      gifts: 0,
    };
    for (const p of PRODUCTS) map[p.category] += 1;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (onlyWishlist && !wishlistIds.includes(p.id)) return false;
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!q) return true;
      return (
        p.nameFa.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
    if (sortBy === 'popular') return [...list].sort((a, b) => b.reviewsCount - a.reviewsCount);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [activeCategory, onlyWishlist, searchQuery, sortBy, wishlistIds]);

  const resetFilters = () => {
    onCategoryChange('all');
    onSearchChange('');
    setOnlyWishlist(false);
  };

  return (
    <section id="catalog" className="relative bg-bone text-ink">
      <div className="h-px w-full bg-ink/15" />

      <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-16 sm:px-10 lg:px-16 lg:pb-32 lg:pt-24">
        {/* Section masthead */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div data-gsap-reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-ink/55">
              <span className="num text-xs text-bronze">CH. 02</span>
              <span className="h-px w-8 bg-ink/25" />
              <span className="label">La Collection</span>
              <Asterisk className="h-3 w-3 text-bronze" spin />
            </div>
            <h2 className="font-fa mt-5 text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.2] tracking-tight">
              شانزده آفرینش، <span className="font-display italic font-normal">quatre univers</span>
            </h2>
            <p className="font-fa mt-4 max-w-xl text-sm leading-8 text-ink/65">
              از سرم‌های ورق طلای ۲۴ عیار تا اکستریت‌های نیش گراس؛ هر قطعه با شمارهٔ اختصاصی،
              شناسنامهٔ اصالت و بسته‌بندی سلطنتی تقدیم می‌شود.
            </p>
          </div>

          <div data-gsap-reveal className="flex flex-wrap items-center gap-5">
            <div>
              <p className="label-sm text-ink/40">Pièces affichées</p>
              <p className="num mt-1 text-2xl">
                {toPersianDigits(String(filtered.length).padStart(2, '0'))}
                <span className="text-sm text-ink/35"> / {toPersianDigits(PRODUCTS.length)}</span>
              </p>
            </div>
            <span className="h-10 w-px bg-ink/15" />
            <div className="flex items-center gap-1 rounded-full border border-ink/15 p-1">
              <button
                type="button"
                onClick={() => setView('grid')}
                aria-label="نمای شبکه"
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  view === 'grid' ? 'bg-ink text-bone' : 'text-ink/50 hover:text-ink'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setView('list')}
                aria-label="نمای فهرست"
                className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                  view === 'list' ? 'bg-ink text-bone' : 'text-ink/50 hover:text-ink'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="مرتب‌سازی"
                className="font-fa appearance-none rounded-full border border-ink/15 bg-transparent py-2 pl-8 pr-4 text-xs text-ink outline-none transition-colors hover:border-ink/40"
              >
                {(Object.keys(SORT_LABELS) as SortOption[]).map((k) => (
                  <option key={k} value={k}>
                    {SORT_LABELS[k]}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[9px] text-ink/40">
                ▾
              </span>
            </div>
          </div>
        </div>

        {/* Manifesto strip */}
        <div
          data-gsap-reveal
          className="mt-12 grid grid-cols-1 gap-6 border-y border-ink/15 py-6 sm:grid-cols-3 sm:items-center"
        >
          <p className="font-display text-lg italic leading-relaxed text-ink/75 sm:col-span-2">
            « La beauté n’est pas un produit. C’est un rituel. »
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <Asterisk className="h-8 w-8 text-bronze spin-slow" />
            <p className="label-sm max-w-[150px] text-right text-ink/45">
              Édition limitée · Numérotée à la main
            </p>
          </div>
        </div>
      </div>

      {/* Sticky filter rail */}
      <div className="sticky top-[66px] z-30 border-y border-ink/15 bg-bone/92 backdrop-blur-xl lg:top-[76px]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-6 py-3 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id && !onlyWishlist;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setOnlyWishlist(false);
                    onCategoryChange(cat.id);
                  }}
                  className={`font-fa relative shrink-0 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                    active ? 'bg-ink text-bone' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {cat.label}
                  <span
                    className={`num mr-1.5 text-[10px] ${active ? 'text-champagne' : 'text-ink/35'}`}
                  >
                    {toPersianDigits(counts[cat.id])}
                  </span>
                </button>
              );
            })}
            {wishlistIds.length > 0 && (
              <button
                type="button"
                onClick={() => setOnlyWishlist((v) => !v)}
                className={`font-fa flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-xs transition-colors ${
                  onlyWishlist
                    ? 'border-ink bg-ink text-bone'
                    : 'border-ink/20 text-ink/65 hover:border-ink/50'
                }`}
              >
                <Heart className={`h-3 w-3 ${onlyWishlist ? 'fill-champagne text-champagne' : ''}`} />
                برگزیده‌ها
                <span className="num text-[10px] opacity-60">
                  {toPersianDigits(wishlistIds.length)}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative flex flex-1 items-center gap-2 border-b border-ink/20 pb-1 lg:w-56">
              <Search className="h-3.5 w-3.5 text-ink/40" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجو در کلکسیون…"
                className="font-fa w-full bg-transparent text-xs text-ink outline-none placeholder:text-ink/35"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="پاک کردن"
                  className="text-ink/40 hover:text-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {(activeCategory !== 'all' || searchQuery || onlyWishlist) && (
              <button
                type="button"
                onClick={resetFilters}
                className="label-sm shrink-0 text-bronze hover:text-ink"
              >
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Catalog body */}
      <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-10 sm:px-10 lg:px-16 lg:pb-32">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center border border-ink/15 py-24 text-center">
            <Asterisk className="h-8 w-8 text-bronze" spin />
            <p className="font-fa mt-5 text-lg font-semibold">قطعه‌ای مطابق این فیلتر یافت نشد</p>
            <p className="font-fa mt-2 text-sm text-ink/55">
              عبارت دیگری را امتحان کنید یا فیلترها را بازنشانی نمایید.
            </p>
            <button type="button" onClick={resetFilters} className="btn btn-ink mt-6">
              <span className="font-fa">نمایش همه</span>
              <ArrowUpRight className="arrow h-4 w-4" />
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                index={i}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onInspect={onInspectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="border-t border-ink/15">
            {filtered.map((product, i) => (
              <div
                key={product.id}
                onMouseEnter={() => setPreviewSrc(product.image)}
                onMouseLeave={() => setPreviewSrc(null)}
                onMouseMove={(e) => {
                  if (previewRef.current) {
                    previewRef.current.style.transform = `translate3d(${e.clientX + 28}px, ${
                      e.clientY - 150
                    }px, 0)`;
                  }
                }}
                className="group grid grid-cols-12 items-center gap-3 border-b border-ink/12 py-5 transition-colors hover:bg-ink/[0.035] sm:gap-4"
              >
                <span className="num col-span-2 text-sm text-ink/35 sm:col-span-1">
                  {toPersianDigits(String(i + 1).padStart(2, '0'))}
                </span>
                <div className="col-span-10 sm:col-span-4">
                  <h3
                    onClick={() => onInspectProduct(product)}
                    className="font-fa cursor-pointer text-sm font-bold text-ink transition-colors group-hover:text-bronze sm:text-base"
                  >
                    {product.nameFa}
                  </h3>
                  <p className="font-display text-xs italic text-ink/45" dir="ltr">
                    {product.nameEn}
                  </p>
                </div>
                <span className="micro-fa col-span-4 hidden text-ink/45 sm:block">
                  {product.categoryLabel}
                </span>
                <span className="font-fa col-span-6 text-sm font-semibold sm:col-span-2">
                  {formatToman(product.price)}
                </span>
                <div className="col-span-6 flex items-center justify-end gap-2 sm:col-span-5">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="برگزیده"
                    className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                      wishlistIds.includes(product.id)
                        ? 'border-ink bg-ink text-champagne'
                        : 'border-ink/20 text-ink/55 hover:border-ink/50'
                    }`}
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        wishlistIds.includes(product.id) ? 'fill-champagne' : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    aria-label="بررسی"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 text-ink/55 transition-colors hover:border-ink/50 hover:text-ink"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => onAddToCart(product, e.currentTarget)}
                    className="font-fa flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-[11px] font-semibold text-bone transition-colors hover:bg-bronze"
                  >
                    <Plus className="h-3 w-3" />
                    افزودن
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating list preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[60] hidden w-40 overflow-hidden border border-ink/10 shadow-[0_20px_50px_rgba(0,0,0,0.25)] transition-opacity duration-200 lg:block ${
          previewSrc ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {previewSrc && (
          <SmartImage
            src={previewSrc}
            fallbackTitle="MAHORA"
            alt=""
            tone="light"
            wrapperClassName="aspect-[3/4] w-full"
            className="h-full w-full object-cover"
          />
        )}
      </div>
    </section>
  );
};

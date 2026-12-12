import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Eye, Heart, Plus } from 'lucide-react';
import type { Product } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  index: number;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onInspect: (product: Product) => void;
  onAddToCart: (product: Product, sourceEl?: HTMLElement | null) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  isWishlisted,
  onToggleWishlist,
  onInspect,
  onAddToCart,
}) => {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onAddToCart(product, imageWrapRef.current ?? e.currentTarget);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 800);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index % 4, 3) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col"
    >
      {/* Image plate */}
      <div
        ref={imageWrapRef}
        onClick={() => onInspect(product)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onInspect(product);
          }
        }}
        data-cursor-label="Examiner"
        className="relative aspect-[3/4] w-full overflow-hidden bg-bone-2"
      >
        <SmartImage
          src={product.image}
          fallbackSrcs={product.fallbackImages}
          fallbackTitle="MAHORA"
          fallbackSubtitle={product.nameEn.toUpperCase().slice(0, 20)}
          accentHex={product.accentHex}
          alt={product.nameFa}
          tone="light"
          wrapperClassName="!absolute inset-0 h-full w-full"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
        {product.fallbackImages[0] && (
          <SmartImage
            src={product.fallbackImages[0]}
            fallbackSrcs={product.fallbackImages.slice(1)}
            fallbackTitle="MAHORA"
            alt=""
            tone="light"
            wrapperClassName="!absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            className="h-full w-full object-cover"
          />
        )}

        {/* Index */}
        <span className="num absolute right-3 top-3 text-sm text-ink/55">
          {toPersianDigits(String(index + 1).padStart(2, '0'))}
        </span>

        {/* Wishlist */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'حذف از برگزیده‌ها' : 'افزودن به برگزیده‌ها'}
          className={`absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all ${
            isWishlisted
              ? 'border-ink bg-ink text-champagne'
              : 'border-ink/15 bg-bone/70 text-ink/70 hover:border-ink/50 hover:text-ink'
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-champagne' : ''}`} />
        </button>

        {/* 3D badge */}
        {product.sceneKey && (
          <span className="label-sm absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-ink/80 px-2 py-1 text-bone backdrop-blur-md">
            <Box className="h-3 w-3 text-champagne" /> 3D
          </span>
        )}

        {/* Hover actions */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center gap-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={handleAdd}
            className={`font-fa flex flex-1 items-center justify-center gap-1.5 rounded-full py-2.5 text-[11px] font-semibold transition-colors ${
              added ? 'bg-bronze text-bone' : 'bg-ink text-bone hover:bg-bronze'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            {added ? 'افزوده شد' : 'افزودن به سبد'}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            aria-label="نمای نزدیک"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 bg-bone/85 text-ink backdrop-blur-md transition-colors hover:bg-ink hover:text-bone"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-3 flex items-start justify-between gap-3 border-t border-ink/15 pt-3">
        <div className="min-w-0">
          <p className="micro-fa text-ink/40">{product.categoryLabel}</p>
          <h3
            onClick={() => onInspect(product)}
            className="font-fa mt-1 cursor-pointer text-[15px] font-bold leading-6 text-ink transition-colors hover:text-bronze"
          >
            {product.nameFa}
          </h3>
          <p className="font-display truncate text-xs italic text-ink/45" dir="ltr">
            {product.nameEn}
          </p>
        </div>
        <div className="shrink-0 text-left">
          {product.compareAtPrice && (
            <p className="font-fa text-[10px] text-ink/35 line-through">
              {formatToman(product.compareAtPrice)}
            </p>
          )}
          <p className="font-fa text-sm font-bold text-ink">{formatToman(product.price)}</p>
          <p className="micro-fa mt-1 text-ink/40">{product.volume}</p>
        </div>
      </div>
    </motion.article>
  );
};

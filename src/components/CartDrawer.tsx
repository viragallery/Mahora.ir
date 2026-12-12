import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, type Product } from '../data/products';
import { formatToman, toPersianDigits } from '../utils/format';
import { SmartImage } from './SmartImage';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftNote, setGiftNote] = useState('');
  const [checkedOut, setCheckedOut] = useState(false);

  const handleClose = useCallback(() => {
    setCheckedOut(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, handleClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : 180000;
  const total = afterDiscount + shipping;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const applyCode = (raw: string) => {
    const code = raw.trim().toUpperCase();
    if (code === 'MAHORA10') {
      setPromoInput('MAHORA10');
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('کد تخفیف معتبر نیست. کد MAHORA10 را انتخاب کنید.');
    }
  };

  const checkout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
      setPromoApplied(false);
      setPromoInput('');
      setGiftNote('');
    }, 320);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-ink/70 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 left-0 z-[71] flex w-full max-w-md flex-col border-r border-ink/15 bg-bone text-ink shadow-[20px_0_80px_rgba(0,0,0,0.45)]"
            aria-label="سبد خرید"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-ink/15 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-bronze" />
                <h2 className="font-fa text-lg font-bold">سبد خرید</h2>
                <span className="num rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-bone">
                  {toPersianDigits(items.reduce((s, i) => s + i.quantity, 0))}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="بستن سبد خرید"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-bone"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free shipping meter */}
            {!checkedOut && items.length > 0 && (
              <div className="border-b border-ink/12 bg-bone-2/60 px-6 py-3.5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-fa inline-flex items-center gap-1.5 text-ink/70">
                    <Truck className="h-3.5 w-3.5 text-bronze" />
                    {remaining === 0
                      ? 'ارسال VIP شما رایگان شد.'
                      : `${formatToman(remaining)} تا ارسال رایگان VIP`}
                  </span>
                  <span className="num text-bronze">{toPersianDigits(Math.round(progress))}٪</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    className="h-full rounded-full bg-bronze"
                    initial={false}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.45 }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-bone">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-fa mt-5 text-xl font-bold">سفارش شما با شکوه ثبت شد</h3>
                  <p className="font-fa mt-2.5 max-w-xs text-sm leading-7 text-ink/60">
                    سپاس از اعتماد شما به خانهٔ زیبایی ماهورا. بستهٔ شما با روبان ابریشمی و مهر
                    مومی طلایی آماده‌سازی و ارسال خواهد شد.
                  </p>
                  <p className="font-display mt-4 rounded-full border border-ink/15 px-4 py-1.5 text-xs tracking-widest">
                    MH-84920
                  </p>
                  <button type="button" onClick={handleClose} className="btn btn-ink mt-7">
                    <span className="font-fa">ادامهٔ گشت‌وگذار</span>
                  </button>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-ink/15 text-ink/40">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-fa mt-5 text-base font-semibold">سبد خرید شما خالی است</p>
                  <p className="font-fa mt-2 max-w-xs text-xs leading-6 text-ink/50">
                    از میان عطرهای نیش، سرم‌های طلایی و پک‌های هدیهٔ ماهورا انتخاب کنید.
                  </p>
                  <a href="#catalog" onClick={handleClose} className="btn btn-ink mt-6">
                    <span className="font-fa">مشاهدهٔ کلکسیون</span>
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {items.map(({ product, quantity }) => (
                        <motion.li
                          key={product.id}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -30, height: 0 }}
                          className="flex gap-3.5 border border-ink/12 bg-bone-2/50 p-3"
                        >
                          <SmartImage
                            src={product.image}
                            fallbackSrcs={product.fallbackImages}
                            alt={product.nameFa}
                            tone="light"
                            wrapperClassName="h-24 w-20 shrink-0"
                            className="h-full w-full object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-fa line-clamp-2 text-sm font-bold leading-5">
                                {product.nameFa}
                              </h3>
                              <button
                                type="button"
                                onClick={() => onRemove(product.id)}
                                aria-label="حذف"
                                className="p-0.5 text-ink/35 transition-colors hover:text-oxblood"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="micro-fa mt-0.5 text-ink/40">{product.volume}</p>
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <div className="inline-flex items-center rounded-full border border-ink/20 p-0.5">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, -1)}
                                  aria-label="کاهش"
                                  className="flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-ink/10"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="num w-7 text-center text-xs font-bold">
                                  {toPersianDigits(quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(product.id, 1)}
                                  aria-label="افزایش"
                                  className="flex h-6 w-6 items-center justify-center rounded-full transition-colors hover:bg-ink/10"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <span className="font-fa text-xs font-bold text-bronze sm:text-sm">
                                {formatToman(product.price * quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Gift wrapping */}
                  <div className="border border-ink/15 bg-bone-2/40 p-3.5">
                    <label className="flex cursor-pointer items-center justify-between gap-3">
                      <span className="font-fa inline-flex items-center gap-2 text-xs font-semibold">
                        <Gift className="h-4 w-4 text-bronze" />
                        بسته‌بندی هدیهٔ سلطنتی با مهر مومی (رایگان)
                      </span>
                      <input
                        type="checkbox"
                        checked={giftWrap}
                        onChange={(e) => setGiftWrap(e.target.checked)}
                        className="h-4 w-4 accent-ink"
                      />
                    </label>
                    {giftWrap && (
                      <input
                        type="text"
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="متن دلخواه روی کارت خطاطی‌شده (اختیاری)…"
                        className="field-line font-fa mt-2.5 text-xs"
                      />
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {!checkedOut && items.length > 0 && (
              <div className="space-y-3.5 border-t border-ink/15 bg-bone px-6 py-4">
                <div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      applyCode(promoInput);
                    }}
                    className="flex items-center gap-2"
                  >
                    <div className="relative flex-1">
                      <Tag className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink/35" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="کد تخفیف…"
                        className="field-line font-display pr-6 text-xs tracking-widest"
                        dir="ltr"
                      />
                    </div>
                    <button
                      type="submit"
                      className="font-fa shrink-0 rounded-full border border-ink/25 px-4 py-2 text-xs transition-colors hover:bg-ink hover:text-bone"
                    >
                      اعمال
                    </button>
                  </form>
                  {!promoApplied && (
                    <button
                      type="button"
                      onClick={() => applyCode('MAHORA10')}
                      className="font-fa mt-2 inline-flex items-center gap-1.5 text-[11px] text-bronze hover:text-ink"
                    >
                      <span>اعمال سریع کد هدیهٔ ۱۰٪:</span>
                      <span className="font-display font-semibold tracking-widest underline">
                        MAHORA10
                      </span>
                    </button>
                  )}
                  {promoError && <p className="font-fa mt-1 text-[11px] text-oxblood">{promoError}</p>}
                  {promoApplied && (
                    <p className="font-fa mt-1.5 flex items-center gap-1 text-[11px] text-bronze">
                      <Check className="h-3 w-3" /> کد تخفیف ۱۰٪ ماهورا اعمال شد.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-ink/60">
                  <div className="flex justify-between">
                    <span className="font-fa">جمع جزء</span>
                    <span className="font-fa">{formatToman(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-bronze">
                      <span className="font-fa">تخفیف ویژه (۱۰٪)</span>
                      <span className="font-fa">− {formatToman(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="font-fa">هزینهٔ ارسال اکسپرس</span>
                    <span className="font-fa">{shipping === 0 ? 'رایگان' : formatToman(shipping)}</span>
                  </div>
                  <div className="my-2 h-px bg-ink/15" />
                  <div className="flex items-center justify-between text-sm font-bold">
                    <span className="font-fa">مبلغ قابل پرداخت</span>
                    <span className="font-fa text-base text-bronze">{formatToman(total)}</span>
                  </div>
                </div>

                <button type="button" onClick={checkout} className="btn btn-ink w-full">
                  <span className="font-fa">تکمیل سفارش و پرداخت</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

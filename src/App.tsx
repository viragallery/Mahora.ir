import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { MagneticCursor } from './components/MagneticCursor';
import { AmbientParticles } from './components/AmbientParticles';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EditorialBanner } from './components/EditorialBanner';
import { SignatureRitualSection } from './components/SignatureRitualSection';
import { CatalogSection } from './components/CatalogSection';
import { AtelierSections } from './components/AtelierSections';
import { StudioViewModal } from './components/StudioViewModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { FlyToCartLayer, type FlyingItem } from './components/FlyToCartLayer';
import { PRODUCTS, type CategoryId, type Product, type SceneFocusId } from './data/products';

gsap.registerPlugin(ScrollTrigger);

const CART_KEY = 'mahora_editorial_cart_v2';
const WISHLIST_KEY = 'mahora_editorial_wishlist_v2';

const CHAPTERS = [
  { id: 'hero', n: '01', label: 'Atelier' },
  { id: 'catalog', n: '02', label: 'Collection' },
  { id: 'ritual', n: '03', label: 'Rituels' },
  { id: 'atelier', n: '04', label: 'Maison' },
  { id: 'reviews', n: '05', label: 'Chroniques' },
];

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product || entry.quantity <= 0) return null;
        return { product, quantity: Math.min(20, entry.quantity) };
      })
      .filter((x): x is CartItem => Boolean(x));
  } catch {
    return [];
  }
}

function loadWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadWishlist);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartPulse, setCartPulse] = useState(0);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [externalSceneFocus, setExternalSceneFocus] = useState<SceneFocusId | null>(null);
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState('hero');

  const cartButtonRef = useRef<HTMLButtonElement | null>(null);
  const flyIdRef = useRef(1);
  const toastTimerRef = useRef<number>(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart.map((i) => ({ id: i.product.id, quantity: i.quantity })))
      );
    } catch {
      /* ignore */
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      /* ignore */
    }
  }, [wishlistIds]);

  // GSAP scroll reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (introDone) ScrollTrigger.refresh();
  }, [introDone]);

  // Chapter rail observer
  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveChapter(visible.target.id);
      },
      { threshold: [0.15, 0.4, 0.7], rootMargin: '-20% 0px -30% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const fly = useCallback((image: string, sourceEl?: HTMLElement | null) => {
    const target = cartButtonRef.current;
    if (!sourceEl || !target) return;
    const s = sourceEl.getBoundingClientRect();
    const t = target.getBoundingClientRect();
    const id = flyIdRef.current++;
    setFlyingItems((prev) => [
      ...prev,
      {
        id,
        image,
        startX: s.left + s.width / 2,
        startY: s.top + s.height / 2,
        endX: t.left + t.width / 2,
        endY: t.top + t.height / 2,
      },
    ]);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, sourceEl?: HTMLElement | null) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: Math.min(20, i.quantity + quantity) }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
      fly(product.image, sourceEl);
      window.setTimeout(() => setCartPulse((p) => p + 1), sourceEl ? 560 : 0);
      showToast(`«${product.nameFa}» به سبد خرید افزوده شد.`);
    },
    [fly, showToast]
  );

  const quickAdd = useCallback(
    (product: Product, sourceEl?: HTMLElement | null) => addToCart(product, 1, sourceEl),
    [addToCart]
  );

  const addBundle = useCallback(
    (products: Product[], sourceEl?: HTMLElement | null) => {
      if (products.length === 0) return;
      setCart((prev) => {
        let next = [...prev];
        for (const p of products) {
          const idx = next.findIndex((i) => i.product.id === p.id);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + 1) };
          } else {
            next = [...next, { product: p, quantity: 1 }];
          }
        }
        return next;
      });
      fly(products[0].image, sourceEl);
      window.setTimeout(() => setCartPulse((p) => p + 1), sourceEl ? 560 : 0);
      showToast('آیین انتخابی به‌صورت کامل به سبد خرید افزوده شد.');
    },
    [fly, showToast]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        const product = PRODUCTS.find((p) => p.id === productId);
        if (product) {
          showToast(
            exists
              ? `«${product.nameFa}» از برگزیده‌ها حذف شد.`
              : `«${product.nameFa}» به برگزیده‌ها افزوده شد.`
          );
        }
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const viewIn3D = useCallback((sceneKey: Exclude<SceneFocusId, 'overview'>) => {
    setExternalSceneFocus(sceneKey);
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const updateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handlePreloaderDone = useCallback(() => setIntroDone(true), []);
  const closeStudio = useCallback(() => setInspectedProduct(null), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const consumeExternalFocus = useCallback(() => setExternalSceneFocus(null), []);
  const removeItem = useCallback(
    (id: string) => setCart((prev) => prev.filter((i) => i.product.id !== id)),
    []
  );
  const clearCart = useCallback(() => setCart([]), []);
  const flyDone = useCallback(
    (id: number) => setFlyingItems((prev) => prev.filter((x) => x.id !== id)),
    []
  );

  return (
    <div dir="rtl" className="relative min-h-screen bg-ink text-bone">
      <div className="grain-overlay" aria-hidden="true" />

      <Preloader onComplete={handlePreloaderDone} />
      <MagneticCursor />
      <AmbientParticles />

      <Header
        cartCount={totalCount}
        wishlistCount={wishlistIds.length}
        cartPulse={cartPulse}
        cartButtonRef={cartButtonRef}
        onOpenCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onInspectProduct={setInspectedProduct}
      />

      {/* Fixed chapter rail (difference blend so it reads on ink & bone) */}
      <nav
        aria-label="فصل‌های سایت"
        className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 mix-blend-difference xl:flex"
      >
        {CHAPTERS.map((c) => {
          const active = activeChapter === c.id;
          return (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="group flex items-center gap-2.5"
              aria-label={c.label}
            >
              <span
                className={`h-px bg-white transition-all duration-500 ${
                  active ? 'w-8 opacity-100' : 'w-3.5 opacity-40 group-hover:w-6 group-hover:opacity-80'
                }`}
              />
              <span
                className={`num text-[9px] tracking-widest text-white transition-opacity ${
                  active ? 'opacity-100' : 'opacity-40 group-hover:opacity-80'
                }`}
              >
                {c.n}
              </span>
            </a>
          );
        })}
      </nav>

      <main>
        <HeroSection
          ready={introDone}
          externalFocus={externalSceneFocus}
          onExternalFocusConsumed={consumeExternalFocus}
          onInspectProduct={setInspectedProduct}
          onAddToCart={quickAdd}
        />

        <EditorialBanner />

        <CatalogSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onInspectProduct={setInspectedProduct}
          onAddToCart={quickAdd}
        />

        <SignatureRitualSection
          onInspectProduct={setInspectedProduct}
          onAddToCart={quickAdd}
          onAddBundle={addBundle}
        />

        <AtelierSections onSelectCategory={setActiveCategory} />
      </main>

      <StudioViewModal
        product={inspectedProduct}
        onClose={closeStudio}
        onAddToCart={addToCart}
        onViewIn3D={viewIn3D}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={closeCart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={clearCart}
      />

      <FlyToCartLayer items={flyingItems} onDone={flyDone} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-bone/20 bg-ink/92 px-5 py-2.5 text-xs text-bone shadow-[0_14px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:text-sm"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-champagne text-ink">
              <Check className="h-3 w-3" />
            </span>
            <span className="font-fa whitespace-nowrap">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

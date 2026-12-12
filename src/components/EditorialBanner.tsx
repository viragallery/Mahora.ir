import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/products';
import { SmartImage } from './SmartImage';
import { Asterisk } from './MahoraLogo';

const MARQUEE = [
  'MAHORA · MAISON DE BEAUTÉ',
  'Livraison VIP offerte dès 5 000 000 T',
  'Édition limitée · Numérotée à la main',
  '24K GOLD SKINCARE',
  'Haute Parfumerie · Grasse',
  'Emballage cadeau avec sceau de cire',
  'COUTURE BEAUTY · PARIS',
];

export const EditorialBanner: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 });
  const sy = useSpring(my, { stiffness: 90, damping: 20 });
  const imgX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const imgY = useTransform(sy, [-0.5, 0.5], [-12, 12]);

  const copy = () => {
    try {
      navigator.clipboard?.writeText('MAHORA10');
    } catch {
      /* ignore */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="campaign" className="relative">
      {/* Bone marquee */}
      <div dir="ltr" className="overflow-hidden border-y border-ink/15 bg-bone py-3.5 text-ink">
        <div className="marquee-track">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-8 pr-8">
              {MARQUEE.map((item, i) => (
                <span key={`${half}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
                  <span
                    dir={/[A-Z]/.test(item) ? 'ltr' : 'rtl'}
                    className={
                      /[A-Z]/.test(item)
                        ? 'font-display text-sm tracking-[0.28em] text-ink/70'
                        : 'font-fa text-xs text-ink/60'
                    }
                  >
                    {item}
                  </span>
                  <Asterisk className="h-3 w-3 text-bronze" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Ink campaign band */}
      <div className="bg-ink py-14 text-bone sm:py-20">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div
            data-gsap-reveal
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => {
              mx.set(0);
              my.set(0);
            }}
            className="relative overflow-hidden border border-bone/15"
          >
            <motion.div style={{ x: imgX, y: imgY, scale: 1.1 }} className="absolute inset-0">
              <SmartImage
                src={EDITORIAL_IMAGES.campaignBanner}
                fallbackSrcs={[EDITORIAL_IMAGES.campaignFallback]}
                fallbackTitle="MAHORA"
                fallbackSubtitle="ÉDITION MMXXVI"
                alt="کمپین عکاسی لوکس ماهورا"
                tone="dark"
                wrapperClassName="h-full w-full"
                className="h-full w-full object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-l from-ink/95 via-ink/70 to-ink/25" />
            <div className="pointer-events-none absolute inset-3 border border-bone/12 sm:inset-4" />

            <div className="relative grid grid-cols-1 gap-8 px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-12 lg:px-16 lg:py-20">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 text-bone/55">
                  <span className="num text-xs text-champagne">ÉDITION</span>
                  <span className="h-px w-8 bg-bone/25" />
                  <span className="label">MMXXVI · Collection privée</span>
                </div>
                <h2 className="font-fa mt-5 text-[clamp(1.8rem,3.6vw,3rem)] font-extrabold leading-[1.25]">
                  مجموعه «نور و ابریشم» —{' '}
                  <span className="font-display italic font-normal text-champagne">
                    10% de bienvenue
                  </span>
                </h2>
                <p className="font-fa mt-4 max-w-xl text-sm leading-8 text-bone/60">
                  هر شیشه در کارگاه‌های گراس و میلان با دست بازبینی شده و در هاردباکس مخملی با
                  روبان شامپاینی و مهر مومی اختصاصی ارسال می‌شود.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href="#catalog" data-magnetic className="btn btn-bone">
                    <span className="font-fa">خرید از کلکسیون ویژه</span>
                    <ArrowLeft className="arrow h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={copy}
                    className="btn btn-line-bone"
                  >
                    <span className="font-display tracking-[0.22em]">MAHORA10</span>
                    {copied ? (
                      <span className="flex items-center gap-1 text-champagne">
                        <Check className="h-3.5 w-3.5" />
                        <span className="font-fa text-[11px]">کپی شد</span>
                      </span>
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="hidden items-end justify-end lg:col-span-5 lg:flex">
                <div className="text-left">
                  <p className="font-display text-6xl italic leading-none text-bone/25">N° 01</p>
                  <p className="label-sm mt-3 text-bone/40">Édition numérotée</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

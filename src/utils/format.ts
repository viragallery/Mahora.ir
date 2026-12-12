const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => persianDigits[Number(d)]);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(Math.round(amount));
  return `${toPersianDigits(formatted.replace(/,/g, '٬'))} تومان`;
}

export function formatRating(rating: number): string {
  return toPersianDigits(rating.toFixed(1).replace('.', '٫'));
}

/**
 * Generates an inline luxury champagne-gold SVG fallback card so no product
 * slot ever appears empty even under severe network filtering or slow links.
 */
export function createLuxuryFallbackSvg(
  title = 'MAHORA',
  subtitle = 'HAUTE BEAUTÉ',
  accent = '#E5B887'
): string {
  const safeTitle = title.replace(/[<>&"]/g, '');
  const safeSub = subtitle.replace(/[<>&"]/g, '');
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
    <defs>
      <radialGradient id="bg" cx="50%" cy="38%" r="72%">
        <stop offset="0%" stop-color="#2B1E1F"/>
        <stop offset="55%" stop-color="#150F11"/>
        <stop offset="100%" stop-color="#0B090A"/>
      </radialGradient>
      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#B88754"/>
        <stop offset="45%" stop-color="#F6DFC1"/>
        <stop offset="100%" stop-color="${accent}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="1000" fill="url(#bg)"/>
    <circle cx="400" cy="430" r="240" fill="url(#glow)"/>
    <rect x="44" y="44" width="712" height="912" rx="18" fill="none" stroke="url(#gold)" stroke-opacity="0.32" stroke-width="1.5"/>
    <rect x="60" y="60" width="680" height="880" rx="12" fill="none" stroke="url(#gold)" stroke-opacity="0.14" stroke-width="1"/>
    <g transform="translate(400 420)" fill="none" stroke="url(#gold)" stroke-width="2.2">
      <polygon points="0,-118 96,0 0,118 -96,0" stroke-opacity="0.65"/>
      <circle cx="0" cy="0" r="74" stroke-opacity="0.4"/>
      <path d="M-38 34 L-38 -28 L0 14 L38 -28 L38 34" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M0 -56 L5 -44 L17 -39 L5 -34 L0 -22 L-5 -34 L-17 -39 L-5 -44 Z" fill="url(#gold)" stroke="none"/>
    </g>
    <text x="400" y="645" text-anchor="middle" fill="url(#gold)" font-family="Georgia, serif" font-size="38" letter-spacing="10">${safeTitle}</text>
    <text x="400" y="692" text-anchor="middle" fill="#C9B7A6" font-family="Georgia, serif" font-size="16" letter-spacing="6">${safeSub}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

import * as THREE from 'three';

export interface MarbleTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(tex: THREE.CanvasTexture, isColor: boolean, repeat = 1) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates Nero Marquina obsidian marble with delicate gold & warm ivory veining.
 */
export function createDarkMarbleTextures(size = 512): MarbleTextureSet {
  const rand = seededRandom(42);
  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  // Rich obsidian-espresso base
  const baseGrad = cCtx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, '#171315');
  baseGrad.addColorStop(0.5, '#110D0F');
  baseGrad.addColorStop(1, '#1B1517');
  cCtx.fillStyle = baseGrad;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Polished stone base roughness (~0.24)
  rCtx.fillStyle = '#3E3E3E';
  rCtx.fillRect(0, 0, size, size);

  // Soft cloudy mineral variation
  for (let i = 0; i < 48; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 35 + rand() * 110;
    const g = cCtx.createRadialGradient(x, y, 0, x, y, rad);
    const tone = rand() > 0.5 ? 'rgba(56, 44, 42, 0.14)' : 'rgba(10, 8, 9, 0.22)';
    g.addColorStop(0, tone);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    cCtx.fillStyle = g;
    cCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);

    const rg = rCtx.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, rand() > 0.5 ? 'rgba(92,92,92,0.22)' : 'rgba(38,38,38,0.22)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    rCtx.fillStyle = rg;
    rCtx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  // Flowing champagne-gold & warm-ivory veins
  const drawVein = (isGold: boolean, width: number, alpha: number) => {
    let x = rand() * size;
    let y = -10;
    const pts: Array<[number, number]> = [[x, y]];
    const steps = 16;
    const drift = (rand() - 0.35) * 260;
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      x += drift / steps + (rand() - 0.5) * 44;
      y = t * (size + 20) + (rand() - 0.5) * 18;
      pts.push([x, y]);
    }

    const stroke = (ctx: CanvasRenderingContext2D, style: string, lw: number) => {
      ctx.save();
      ctx.strokeStyle = style;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
        const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      ctx.stroke();
      ctx.restore();
    };

    const col = isGold
      ? `rgba(229, 184, 135, ${alpha})`
      : `rgba(235, 224, 212, ${alpha * 0.85})`;
    stroke(cCtx, col, width);
    stroke(cCtx, isGold ? `rgba(255,232,198,${alpha * 0.35})` : `rgba(255,250,244,${alpha * 0.28})`, width * 2.8);
    stroke(bCtx, `rgba(180,180,180,${alpha * 0.45})`, width * 1.2);
    stroke(rCtx, `rgba(120,120,120,${alpha * 0.6})`, width * 1.5);
  };

  for (let i = 0; i < 9; i++) drawVein(i % 2 === 0, 0.9 + rand() * 1.6, 0.22 + rand() * 0.26);
  for (let i = 0; i < 14; i++) drawVein(i % 3 === 0, 0.4 + rand() * 0.7, 0.1 + rand() * 0.16);

  return {
    map: configureTexture(new THREE.CanvasTexture(colorCanvas), true, 1),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, 1),
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 1),
  };
}

/**
 * Generates warm honed champagne travertine stone for contrasting pedestal.
 */
export function createTravertineTextures(size = 512): MarbleTextureSet {
  const rand = seededRandom(108);
  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  cCtx.fillStyle = '#C9B39B';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#9A9A9A';
  rCtx.fillRect(0, 0, size, size);

  // Horizontal sedimentary strata
  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
    const shade = Math.floor(175 + wave * 34 + (rand() - 0.5) * 18);
    const r = Math.min(230, shade + 18);
    const g = Math.min(215, shade + 2);
    const b = Math.min(195, shade - 16);
    cCtx.fillStyle = `rgba(${r},${g},${b},0.48)`;
    cCtx.fillRect(0, y, size, 2 + rand() * 3);

    const rv = Math.floor(130 + wave * 40 + (rand() - 0.5) * 20);
    rCtx.fillStyle = `rgba(${rv},${rv},${rv},0.4)`;
    rCtx.fillRect(0, y, size, 2);
  }

  // Fine natural pores
  for (let i = 0; i < 220; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 2 + rand() * 14;
    const h = 0.8 + rand() * 1.6;
    cCtx.fillStyle = `rgba(110, 88, 68, ${0.12 + rand() * 0.14})`;
    cCtx.fillRect(x, y, w, h);
    bCtx.fillStyle = 'rgba(70,70,70,0.45)';
    bCtx.fillRect(x, y, w, h);
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(colorCanvas), true, 1),
    bumpMap: configureTexture(new THREE.CanvasTexture(bumpCanvas), false, 1),
    roughnessMap: configureTexture(new THREE.CanvasTexture(roughCanvas), false, 1),
  };
}

/**
 * Crisp engraved luxury label plaque for the hero perfume flacon.
 */
export function createPerfumeLabelTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // Warm ivory-parchment satin card
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#F7EFE3');
  bg.addColorStop(0.5, '#EFE3D1');
  bg.addColorStop(1, '#E6D4BC');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Fine double gold-foil border
  ctx.strokeStyle = '#9E7142';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, w - 44, h - 44);
  ctx.strokeStyle = '#C79A66';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(34, 34, w - 68, h - 68);

  // Tiny monogram emblem at top
  ctx.save();
  ctx.translate(w / 2, 132);
  ctx.strokeStyle = '#7A542E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -42);
  ctx.lineTo(36, 0);
  ctx.lineTo(0, 42);
  ctx.lineTo(-36, 0);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-16, 14);
  ctx.lineTo(-16, -12);
  ctx.lineTo(0, 6);
  ctx.lineTo(16, -12);
  ctx.lineTo(16, 14);
  ctx.stroke();
  ctx.restore();

  // Brand typography
  ctx.fillStyle = '#231712';
  ctx.textAlign = 'center';
  ctx.font = '600 58px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('MAHORA', w / 2, 272);

  ctx.fillStyle = '#8C6239';
  ctx.font = '500 22px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('·  P A R I S  ·', w / 2, 314);

  // Hairline rule
  ctx.strokeStyle = '#B48858';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(130, 355);
  ctx.lineTo(w - 130, 355);
  ctx.stroke();

  // Fragrance title
  ctx.fillStyle = '#1E1410';
  ctx.font = 'italic 600 50px "Cormorant Garamond", Georgia, serif';
  ctx.fillText("L'Or", w / 2, 430);

  ctx.fillStyle = '#5B402A';
  ctx.font = '500 20px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('EXTRAIT DE PARFUM', w / 2, 480);

  ctx.fillStyle = '#7A5A3D';
  ctx.font = '500 18px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('100 ML  ·  3.4 FL.OZ', w / 2, 558);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Dark obsidian & gold-foil wrap label for the dropper serum bottle.
 */
export function createSerumLabelTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 384;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, 0);
  bg.addColorStop(0, '#120D0E');
  bg.addColorStop(0.5, '#1D1517');
  bg.addColorStop(1, '#120D0E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#E5B887';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  ctx.fillStyle = '#F2D6B0';
  ctx.textAlign = 'center';
  ctx.font = '600 44px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('MAHORA', w / 2, 128);

  ctx.fillStyle = '#C9937A';
  ctx.font = '500 18px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('24K  ELIXIR', w / 2, 168);

  ctx.strokeStyle = 'rgba(229,184,135,0.55)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(150, 198);
  ctx.lineTo(w - 150, 198);
  ctx.stroke();

  ctx.fillStyle = '#F5EFE8';
  ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('NOIR GOLD', w / 2, 248);

  ctx.fillStyle = '#D2B593';
  ctx.font = '400 17px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('NIGHT SERUM · 30 ML', w / 2, 294);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Soft radial contact shadow decal to anchor pedestals and bottles naturally.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.5);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.34)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

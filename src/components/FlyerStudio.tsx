import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Camera, Check, Copy, Download, Image as ImageIcon, Layers, Upload } from 'lucide-react';
import { ACTS } from '../game/acts';
import { GameEngine, ShowcaseSceneOptions } from '../game/engine';
import { ActId } from '../game/types';

interface FlyerStudioProps {
  onClose: () => void;
}

type FlyerMode = 'cover' | 'gameplay';
type FlyerFormatId = 'ig_4_5' | 'ig_story_9_16' | 'square_1_1' | 'x_16_9';
type GameplaySceneId =
  | 'act1_gallegos'
  | 'act2_estepa'
  | 'act3_tehuelches'
  | 'act4_laanita'
  | 'custom';

interface FormatSpec {
  id: FlyerFormatId;
  label: string;
  platformHint: string;
  width: number;
  height: number;
  coverFilename: string;
  gameplayFilenamePrefix: string;
  cropFocusX?: number;
  cropFocusY: number;
}

interface GameplayPreset {
  id: Exclude<GameplaySceneId, 'custom'>;
  actId: ActId;
  tabLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  scene: ShowcaseSceneOptions;
}

const FORMATS: FormatSpec[] = [
  {
    id: 'ig_4_5',
    label: 'Instagram Feed / Carrusel (4:5)',
    platformHint: '1080 × 1350 px · Ideal IG y feed X',
    width: 1080,
    height: 1350,
    coverFilename: 'flyer_portada_patagonia_rebelde_4x5.png',
    gameplayFilenamePrefix: 'flyer_gameplay_patagonia_4x5',
    cropFocusX: 0.5,
    cropFocusY: 0.75,
  },
  {
    id: 'ig_story_9_16',
    label: 'Instagram Historia / Reel (9:16)',
    platformHint: '1080 × 1920 px · Vertical con zona segura',
    width: 1080,
    height: 1920,
    coverFilename: 'flyer_portada_patagonia_rebelde_historia_9x16.png',
    gameplayFilenamePrefix: 'flyer_gameplay_patagonia_historia_9x16',
    cropFocusX: 0.78,
    cropFocusY: 0.5,
  },
  {
    id: 'square_1_1',
    label: 'Cuadrado IG / X (1:1)',
    platformHint: '1080 × 1080 px · Universal IG y X',
    width: 1080,
    height: 1080,
    coverFilename: 'flyer_portada_patagonia_rebelde_1x1.png',
    gameplayFilenamePrefix: 'flyer_gameplay_patagonia_1x1',
    cropFocusX: 0.5,
    cropFocusY: 0.78,
  },
  {
    id: 'x_16_9',
    label: 'X / Banner (16:9)',
    platformHint: '1600 × 900 px · Apaisado X / web',
    width: 1600,
    height: 900,
    coverFilename: 'flyer_portada_patagonia_rebelde_x_16x9.png',
    gameplayFilenamePrefix: 'flyer_gameplay_patagonia_16x9',
    cropFocusX: 0.5,
    cropFocusY: 0.6,
  },
];

const GAMEPLAY_PRESETS: GameplayPreset[] = [
  {
    id: 'act1_gallegos',
    actId: 1,
    tabLabel: 'Acto I · Río Gallegos',
    kicker: 'SANTA CRUZ · 1920',
    title: 'La primera huelga del sur',
    subtitle: 'Organizá a portuarios y peones frente a la policía y la Liga Patriótica.',
    scene: {
      px: 388,
      py: 544 - 62,
      camX: 0,
      facing: 1,
      moveState: 'run',
      paceMode: 'run',
      rallyNearbyAllies: true,
    },
  },
  {
    id: 'act2_estepa',
    actId: 2,
    tabLabel: 'Acto II · La estepa',
    kicker: 'ESTANCIAS · 1921',
    title: 'La segunda huelga a caballo',
    subtitle: 'Recorré las estancias de Santa Cruz y sumá peones a la columna.',
    scene: {
      px: 2750,
      camX: 2480,
      facing: 1,
      moveState: 'run',
      paceMode: 'run',
      mounted: true,
      rallyNearbyAllies: true,
    },
  },
  {
    id: 'act3_tehuelches',
    actId: 3,
    tabLabel: 'Acto III · Tehuelches',
    kicker: 'RAMAL DESEADO · 1921',
    title: 'La columna del norte',
    subtitle: 'José «Facón Grande» Font y los carreros frente al tren militar.',
    scene: {
      px: 3495,
      py: 474 - 62,
      camX: 3180,
      facing: 1,
      moveState: 'run',
      paceMode: 'run',
      rallyNearbyAllies: true,
    },
  },
  {
    id: 'act4_laanita',
    actId: 4,
    tabLabel: 'Acto IV · La Anita',
    kicker: 'LAGO ARGENTINO · 1921',
    title: 'El cerco en el sur',
    subtitle: 'Asamblea y resistencia frente a los galpones y la cordillera.',
    scene: {
      px: 338,
      py: 540 - 62,
      camX: 0,
      facing: 1,
      moveState: 'walk',
      rallyNearbyAllies: true,
    },
  },
];

const ART_URL = '/src/assets/images/flyer_patagonia_horizonte_1798152969867.jpg';
const ISOTIPO_URL = '/assets/aistudio/Isotipo_Soberan_a_PNG_706313eb.png';

const PALETTE = {
  bgDark: '#101920',
  bgMid: '#1b2934',
  frost: '#eef2f3',
  mist: '#b9c5cb',
  mistDim: '#8b9ba4',
  copper: '#c98b3e',
  crimson: '#b52222',
  crimsonBright: '#c82828',
};

const IG_COPY = `Santa Cruz, 1920–1921. El frío de la estepa, las grandes estancias y la huelga de los peones rurales que se atrevieron a reclamar dignidad.

Deslizá para ver capturas reales del juego: ya podés jugar gratis a La Patagonia Rebelde: Lucha de clases en el fin del mundo, un juego 2D de plataformas, acción, sigilo y memoria histórica.

Directo desde el navegador, en PC o celular (con controles táctiles adaptados).

Jugá acá: patagoniarebelde.soberaniavideojuegos.workers.dev
Una producción de Soberanía Videojuegos.`;

const X_COPY = `Ya salió La Patagonia Rebelde: Lucha de clases en el fin del mundo.

Un juego 2D gratuito de plataformas, sigilo y memoria histórica sobre las huelgas rurales de Santa Cruz (1920–1921). Directo en el navegador, en PC o celular.

Jugá gratis: https://patagoniarebelde.soberaniavideojuegos.workers.dev`;

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

async function captureEngineShot(preset: GameplayPreset): Promise<HTMLCanvasElement> {
  const offscreen = document.createElement('canvas');
  offscreen.width = 1280;
  offscreen.height = 720;

  const engine = new GameEngine(offscreen, ACTS[preset.actId], 'moderate', {
    onHudUpdate: () => {},
    onTriggerDialogue: () => {},
    onActComplete: () => {},
    onGameOver: () => {},
  });

  try {
    await engine.renderShowcaseScene(preset.scene);
  } finally {
    engine.destroy();
  }

  return offscreen;
}

function drawIsotypeTopRight(
  ctx: CanvasRenderingContext2D,
  W: number,
  isoImg: HTMLImageElement | null,
  size: number,
  padX: number,
  padY = padX
): void {
  if (!isoImg) return;
  const isoX = W - padX - size;
  const isoY = padY;
  ctx.save();
  ctx.filter = 'brightness(2.05) contrast(1.06) saturate(0.72)';
  ctx.globalAlpha = 0.88;
  ctx.drawImage(isoImg, 158, 152, 670, 670, isoX, isoY, size, size);
  ctx.restore();
}

function drawWindGustLines(
  ctx: CanvasRenderingContext2D,
  W: number,
  yCenter: number,
  span: number,
  alpha = 0.22
): void {
  ctx.save();
  ctx.lineWidth = 1.5;

  const lines = [
    { offsetY: -10, xShift: -span * 0.14, width: span * 0.72, a: alpha * 0.55 },
    { offsetY: 0, xShift: 0, width: span, a: alpha },
    { offsetY: 10, xShift: span * 0.12, width: span * 0.58, a: alpha * 0.65 },
  ];

  for (const line of lines) {
    const startX = W * 0.5 - line.width * 0.5 + line.xShift;
    const grad = ctx.createLinearGradient(startX, yCenter, startX + line.width, yCenter);
    grad.addColorStop(0, 'rgba(238, 242, 243, 0)');
    grad.addColorStop(0.28, `rgba(185, 197, 203, ${line.a})`);
    grad.addColorStop(0.72, `rgba(201, 139, 62, ${line.a * 0.9})`);
    grad.addColorStop(1, 'rgba(238, 242, 243, 0)');
    ctx.strokeStyle = grad;
    ctx.beginPath();
    ctx.moveTo(startX, yCenter + line.offsetY);
    ctx.lineTo(startX + line.width, yCenter + line.offsetY);
    ctx.stroke();
  }

  ctx.restore();
}

function drawHorizonRule(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  alpha = 0.2
): void {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, 'rgba(238, 242, 243, 0)');
  grad.addColorStop(0.2, `rgba(185, 197, 203, ${alpha})`);
  grad.addColorStop(0.8, `rgba(185, 197, 203, ${alpha})`);
  grad.addColorStop(1, 'rgba(238, 242, 243, 0)');
  ctx.strokeStyle = grad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.stroke();
  ctx.restore();
}

function drawStampTopLeft(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  fontSize: number
): void {
  ctx.save();
  ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = PALETTE.copper;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];
  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines.slice(0, 2);
}

function drawCoverFlyerToCanvas(
  canvas: HTMLCanvasElement,
  format: FormatSpec,
  artImg: HTMLImageElement,
  isoImg: HTMLImageElement | null
): void {
  const { width: W, height: H, cropFocusX = 0.5, cropFocusY } = format;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = PALETTE.bgDark;
  ctx.fillRect(0, 0, W, H);

  // Full-bleed engraving cover framing (no border trim needed)
  const scale = Math.max(W / artImg.width, H / artImg.height);
  const drawW = artImg.width * scale;
  const drawH = artImg.height * scale;
  const dx = (W - drawW) * cropFocusX;
  const dy = (H - drawH) * cropFocusY;
  ctx.drawImage(artImg, dx, dy, drawW, drawH);

  const isWide = format.id === 'x_16_9';
  const isStory = format.id === 'ig_story_9_16';
  const isSquare = format.id === 'square_1_1';

  // Cold slate atmospheric tint so the engraving harmonizes with the austral palette
  ctx.fillStyle = 'rgba(16, 25, 32, 0.14)';
  ctx.fillRect(0, 0, W, H);

  // Top gradient scrim for crisp stamp & Soberanía isotype legibility
  const topScrimH = isStory ? H * 0.24 : isWide ? H * 0.28 : H * 0.22;
  const topScrim = ctx.createLinearGradient(0, 0, 0, topScrimH);
  topScrim.addColorStop(0, 'rgba(16, 25, 32, 0.72)');
  topScrim.addColorStop(1, 'rgba(16, 25, 32, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, W, topScrimH);

  // Bottom slate-blue gradient scrim for typography (starts below the horizon so the steppe stays crisp)
  const scrimStart = isWide ? H * 0.44 : isStory ? H * 0.68 : isSquare ? H * 0.66 : H * 0.68;
  const scrim = ctx.createLinearGradient(0, scrimStart, 0, H);
  scrim.addColorStop(0, 'rgba(16, 25, 32, 0)');
  scrim.addColorStop(0.42, 'rgba(16, 25, 32, 0.72)');
  scrim.addColorStop(1, 'rgba(16, 25, 32, 0.94)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, scrimStart, W, H - scrimStart);

  // Top typographic stamp and Soberanía Videojuegos isotype
  const padSide = Math.round(W * 0.058);
  const topY = isStory ? 175 : Math.round(H * 0.052);

  drawStampTopLeft(ctx, padSide, topY + (isWide ? 36 : 42), 'SANTA CRUZ · 1920–1921', isWide ? 19 : 21);
  drawIsotypeTopRight(ctx, W, isoImg, isWide ? 74 : 84, padSide, topY);

  // Centered poster block (leaves IG Story bottom safe zone open)
  const centerX = W * 0.5;
  const bottomY = isStory ? H - 255 : H - Math.round(H * 0.068);

  const ctaFontSize = isWide ? 21 : 23;
  const ctaHeight = isWide ? 46 : 52;
  const ctaPadX = 32;

  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const ctaText = 'JUGÁ GRATIS';
  const ctaBoxW = ctx.measureText(ctaText).width + ctaPadX * 2;
  const ctaX = centerX - ctaBoxW * 0.5;
  const ctaY = bottomY - ctaHeight;

  ctx.fillStyle = PALETTE.crimson;
  ctx.fillRect(ctaX, ctaY, ctaBoxW, ctaHeight);
  ctx.fillStyle = PALETTE.copper;
  ctx.fillRect(ctaX, ctaY + ctaHeight - 2, ctaBoxW, 2);

  ctx.fillStyle = PALETTE.frost;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(ctaText, centerX, ctaY + ctaHeight / 2);

  const subtitleSize = isWide ? 31 : isSquare ? 34 : 38;
  const subtitleY = ctaY - (isWide ? 34 : 42);
  ctx.save();
  ctx.font = `500 ${subtitleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = PALETTE.mist;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'center';
  ctx.fillText('Lucha de clases en el fin del mundo', centerX, subtitleY);

  const titleSize = isWide ? 74 : isSquare ? 78 : 84;
  const titleY = subtitleY - (isWide ? 52 : 58);
  ctx.font = `700 ${titleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = PALETTE.frost;
  ctx.fillText('La Patagonia Rebelde', centerX, titleY, W - padSide * 2);
  ctx.restore();

  const windY = titleY - (isWide ? 74 : 84);
  drawWindGustLines(ctx, W, windY, isWide ? 360 : 320, 0.36);

  // Subtle short crimson accent tick in center of wind rule
  ctx.fillStyle = PALETTE.crimsonBright;
  ctx.fillRect(centerX - 32, windY - 1.5, 64, 3);
}

function drawGameplayFlyerToCanvas(
  canvas: HTMLCanvasElement,
  format: FormatSpec,
  shotSource: HTMLCanvasElement | HTMLImageElement,
  isoImg: HTMLImageElement | null,
  copy: { kicker: string; title: string; subtitle: string }
): void {
  const { width: W, height: H } = format;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const isWide = format.id === 'x_16_9';
  const isSquare = format.id === 'square_1_1';
  const isStory = format.id === 'ig_story_9_16';

  ctx.clearRect(0, 0, W, H);

  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, PALETTE.bgDark);
  bgGrad.addColorStop(0.55, PALETTE.bgMid);
  bgGrad.addColorStop(1, PALETTE.bgDark);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  if (isWide) {
    // 16:9 full-bleed gameplay with slate scrims & horizon lines
    const sw = shotSource instanceof HTMLImageElement ? shotSource.naturalWidth : shotSource.width;
    const sh = shotSource instanceof HTMLImageElement ? shotSource.naturalHeight : shotSource.height;
    const scale = Math.max(W / Math.max(1, sw), H / Math.max(1, sh));
    const dw = sw * scale;
    const dh = sh * scale;
    ctx.drawImage(shotSource, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);

    const topScrim = ctx.createLinearGradient(0, 0, 0, H * 0.28);
    topScrim.addColorStop(0, 'rgba(16, 25, 32, 0.88)');
    topScrim.addColorStop(1, 'rgba(16, 25, 32, 0)');
    ctx.fillStyle = topScrim;
    ctx.fillRect(0, 0, W, H * 0.28);

    const botScrim = ctx.createLinearGradient(0, H * 0.56, 0, H);
    botScrim.addColorStop(0, 'rgba(16, 25, 32, 0)');
    botScrim.addColorStop(0.45, 'rgba(16, 25, 32, 0.82)');
    botScrim.addColorStop(1, 'rgba(16, 25, 32, 0.96)');
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, H * 0.56, W, H * 0.44);

    const pad = Math.round(W * 0.048);
    drawIsotypeTopRight(ctx, W, isoImg, 74, pad);
    drawStampTopLeft(ctx, pad, pad + 32, `${copy.kicker.toUpperCase()}  ·  SANTA CRUZ`, 18);

    drawHorizonRule(ctx, pad, H - 186, W - pad * 2, 0.22);

    const centerX = W * 0.5;
    ctx.font = '700 56px "Fraunces", Georgia, serif';
    ctx.fillStyle = PALETTE.frost;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(copy.title, centerX, H - 122, W - pad * 2);

    ctx.font = '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = PALETTE.mist;
    ctx.fillText(copy.subtitle, centerX, H - 80, W - pad * 2);

    ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
    const ctaText = 'LA PATAGONIA REBELDE  ·  JUGÁ GRATIS';
    const ctaW = ctx.measureText(ctaText).width + 42;
    ctx.fillStyle = PALETTE.crimson;
    ctx.fillRect(centerX - ctaW * 0.5, H - 56, ctaW, 34);
    ctx.fillStyle = PALETTE.copper;
    ctx.fillRect(centerX - ctaW * 0.5, H - 24, ctaW, 2);
    ctx.fillStyle = PALETTE.frost;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText(ctaText, centerX, H - 39);
    return;
  }

  // Portrait 4:5, Story 9:16, Square 1:1 — austral slate poster layout
  const padX = Math.round(W * 0.068);
  const topPad = isSquare ? 52 : isStory ? 190 : 68;

  // Faint steppe wind-gust lines across upper background
  drawWindGustLines(ctx, W, topPad + 118, W * 0.9, 0.16);

  ctx.font = `700 ${isSquare ? 18 : 20}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = PALETTE.copper;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(copy.kicker.toUpperCase(), padX, topPad + 14);

  ctx.font = `600 ${isSquare ? 22 : 24}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = PALETTE.mist;
  ctx.fillText('La Patagonia Rebelde', padX, topPad + 44);

  ctx.font = `500 ${isSquare ? 14 : 15}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = PALETTE.mistDim;
  ctx.fillText('SANTA CRUZ · 1920–1921', padX, topPad + 76);

  drawIsotypeTopRight(ctx, W, isoImg, isSquare ? 74 : 84, padX, topPad);

  // Clean uncropped 16:9 gameplay window (hairline edge, no heavy drop shadow)
  const frameX = padX;
  const frameW = W - padX * 2;
  const frameH = Math.round((frameW * 9) / 16);
  const frameY = isSquare ? 192 : isStory ? 460 : 242;

  const sw = shotSource instanceof HTMLImageElement ? shotSource.naturalWidth : shotSource.width;
  const sh = shotSource instanceof HTMLImageElement ? shotSource.naturalHeight : shotSource.height;
  const imgScale = Math.max(frameW / Math.max(1, sw), frameH / Math.max(1, sh));
  const dw = sw * imgScale;
  const dh = sh * imgScale;

  ctx.save();
  ctx.beginPath();
  ctx.rect(frameX, frameY, frameW, frameH);
  ctx.clip();
  ctx.drawImage(shotSource, frameX + (frameW - dw) * 0.5, frameY + (frameH - dh) * 0.5, dw, dh);
  ctx.restore();

  // Crisp slate hairline + restrained crimson horizon bar along bottom of frame
  ctx.strokeStyle = 'rgba(238, 242, 243, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(frameX, frameY, frameW, frameH);
  ctx.fillStyle = PALETTE.crimson;
  ctx.fillRect(frameX, frameY + frameH - 3, frameW, 3);

  const centerX = W * 0.5;
  const belowFrameY = frameY + frameH;
  const bottomLimit = H - (isSquare ? 54 : isStory ? 255 : 76);

  const windY = belowFrameY + (isSquare ? 42 : isStory ? 96 : 68);
  drawWindGustLines(ctx, W, windY, 340, 0.26);
  ctx.fillStyle = PALETTE.crimsonBright;
  ctx.fillRect(centerX - 30, windY - 1.5, 60, 3);

  const titleSize = isSquare ? 52 : 62;
  const titleY = windY + (isSquare ? 68 : 84);
  ctx.font = `700 ${titleSize}px "Fraunces", Georgia, serif`;
  ctx.fillStyle = PALETTE.frost;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(copy.title, centerX, titleY, frameW);

  const subSize = isSquare ? 24 : 28;
  ctx.font = `500 ${subSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillStyle = PALETTE.mist;
  const subLines = wrapTextLines(ctx, copy.subtitle, frameW - 20);
  let subY = titleY + (isSquare ? 44 : 52);
  for (const line of subLines) {
    ctx.fillText(line, centerX, subY);
    subY += isSquare ? 34 : 40;
  }

  // Discreet bottom horizon rule flanking the CTA
  const ctaFontSize = isSquare ? 21 : 23;
  const ctaHeight = isSquare ? 46 : 52;
  const ctaPadX = 32;
  ctx.font = `700 ${ctaFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const ctaText = 'JUGÁ GRATIS';
  const ctaBoxW = ctx.measureText(ctaText).width + ctaPadX * 2;
  const ctaX = centerX - ctaBoxW * 0.5;
  const ctaY = bottomLimit - ctaHeight;

  ctx.strokeStyle = 'rgba(185, 197, 203, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, ctaY + ctaHeight / 2);
  ctx.lineTo(ctaX - 24, ctaY + ctaHeight / 2);
  ctx.moveTo(ctaX + ctaBoxW + 24, ctaY + ctaHeight / 2);
  ctx.lineTo(W - padX, ctaY + ctaHeight / 2);
  ctx.stroke();

  ctx.fillStyle = PALETTE.crimson;
  ctx.fillRect(ctaX, ctaY, ctaBoxW, ctaHeight);
  ctx.fillStyle = PALETTE.copper;
  ctx.fillRect(ctaX, ctaY + ctaHeight - 2, ctaBoxW, 2);

  ctx.fillStyle = PALETTE.frost;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ctaText, centerX, ctaY + ctaHeight / 2);
}

export function FlyerStudio({ onClose }: FlyerStudioProps) {
  const [mode, setMode] = useState<FlyerMode>('cover');
  const [selectedFormat, setSelectedFormat] = useState<FlyerFormatId>('ig_4_5');
  const [selectedSceneId, setSelectedSceneId] = useState<GameplaySceneId>('act1_gallegos');
  const [kickerText, setKickerText] = useState(GAMEPLAY_PRESETS[0].kicker);
  const [titleText, setTitleText] = useState(GAMEPLAY_PRESETS[0].title);
  const [subtitleText, setSubtitleText] = useState(GAMEPLAY_PRESETS[0].subtitle);

  const [assetsReady, setAssetsReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [capturingShot, setCapturingShot] = useState(false);
  const [copiedKind, setCopiedKind] = useState<'ig' | 'x' | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const artRef = useRef<HTMLImageElement | null>(null);
  const isoRef = useRef<HTMLImageElement | null>(null);
  const shotCacheRef = useRef<Partial<Record<Exclude<GameplaySceneId, 'custom'>, HTMLCanvasElement>>>({});
  const customShotRef = useRef<HTMLImageElement | null>(null);
  const [activeShotVersion, setActiveShotVersion] = useState(0);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const activeSpec = FORMATS.find((f) => f.id === selectedFormat) || FORMATS[0];

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await document.fonts.ready;
        const [art, iso] = await Promise.all([
          loadImg(ART_URL),
          loadImg(ISOTIPO_URL).catch(() => null),
        ]);
        if (cancelled) return;
        artRef.current = art;
        isoRef.current = iso;
        setAssetsReady(true);
      } catch {
        if (!cancelled) setLoadError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (mode !== 'gameplay' || selectedSceneId === 'custom') return;
    const preset = GAMEPLAY_PRESETS.find((p) => p.id === selectedSceneId);
    if (!preset) return;
    if (shotCacheRef.current[preset.id]) {
      setActiveShotVersion((v) => v + 1);
      return;
    }

    let cancelled = false;
    setCapturingShot(true);
    captureEngineShot(preset)
      .then((shotCanvas) => {
        if (cancelled) return;
        shotCacheRef.current[preset.id] = shotCanvas;
        setCapturingShot(false);
        setActiveShotVersion((v) => v + 1);
      })
      .catch(() => {
        if (!cancelled) setCapturingShot(false);
      });

    return () => {
      cancelled = true;
    };
  }, [mode, selectedSceneId]);

  useEffect(() => {
    if (!assetsReady || !canvasRef.current) return;
    if (mode === 'cover') {
      if (!artRef.current) return;
      drawCoverFlyerToCanvas(canvasRef.current, activeSpec, artRef.current, isoRef.current);
      return;
    }

    const shotSource =
      selectedSceneId === 'custom'
        ? customShotRef.current
        : shotCacheRef.current[selectedSceneId];
    if (!shotSource) return;

    drawGameplayFlyerToCanvas(canvasRef.current, activeSpec, shotSource, isoRef.current, {
      kicker: kickerText,
      title: titleText,
      subtitle: subtitleText,
    });
  }, [
    assetsReady,
    mode,
    activeSpec,
    selectedSceneId,
    activeShotVersion,
    kickerText,
    titleText,
    subtitleText,
  ]);

  const handleSelectPreset = useCallback((preset: GameplayPreset) => {
    setSelectedSceneId(preset.id);
    setKickerText(preset.kicker);
    setTitleText(preset.title);
    setSubtitleText(preset.subtitle);
  }, []);

  const handleUploadCustomShot = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result !== 'string') return;
      try {
        const img = await loadImg(reader.result);
        customShotRef.current = img;
        setSelectedSceneId('custom');
        setKickerText('SANTA CRUZ · 1920–1921');
        setTitleText('Memoria y lucha en la estepa');
        setSubtitleText('Cuatro actos históricos de plataformas, sigilo y resistencia obrera.');
        setActiveShotVersion((v) => v + 1);
      } catch {
        // Ignore broken upload
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }, []);

  const handleDownloadFlyer = useCallback(() => {
    if (!canvasRef.current) return;
    const filename =
      mode === 'cover'
        ? activeSpec.coverFilename
        : `${activeSpec.gameplayFilenamePrefix}_${selectedSceneId}.png`;

    canvasRef.current.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    }, 'image/png');
  }, [activeSpec, mode, selectedSceneId]);

  const handleDownloadRawSource = useCallback(() => {
    if (mode === 'cover') {
      const a = document.createElement('a');
      a.href = ART_URL;
      a.download = 'ilustracion_patagonia_rebelde.jpg';
      a.click();
      return;
    }

    const shot =
      selectedSceneId === 'custom'
        ? customShotRef.current
        : shotCacheRef.current[selectedSceneId];
    if (!shot) return;

    if (shot instanceof HTMLCanvasElement) {
      shot.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `captura_patagonia_${selectedSceneId}.png`;
        a.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      }, 'image/png');
    } else {
      const a = document.createElement('a');
      a.href = shot.src;
      a.download = 'captura_patagonia_propia.png';
      a.click();
    }
  }, [mode, selectedSceneId]);

  const handleCopy = useCallback(async (kind: 'ig' | 'x') => {
    try {
      await navigator.clipboard.writeText(kind === 'ig' ? IG_COPY : X_COPY);
      setCopiedKind(kind);
      window.setTimeout(() => setCopiedKind(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#101920] via-[#15212b] to-[#101920] text-[#eef2f3] overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-5 sm:py-7">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b9c5cb]/15 pb-4 mb-5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[42px] text-xs font-medium text-[#eef2f3] bg-[#1b2934] hover:bg-[#233442] border border-[#b9c5cb]/20 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver al juego</span>
            </button>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-[#c98b3e]">
                <span>Santa Cruz · 1920–1921</span>
                <span className="text-[#b9c5cb]/40">·</span>
                <span className="text-[#b9c5cb]">Soberanía Videojuegos</span>
              </div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#eef2f3] leading-tight">
                Estudio de flyers · La Patagonia Rebelde
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadRawSource}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 min-h-[42px] text-xs font-medium text-[#eef2f3] bg-[#1b2934] hover:bg-[#233442] border border-[#b9c5cb]/20 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImageIcon className="w-4 h-4 text-[#c98b3e]" />
              <span>{mode === 'cover' ? 'Descargar ilustración' : 'Descargar captura'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadFlyer}
              disabled={!assetsReady || (mode === 'gameplay' && capturingShot)}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-[#eef2f3] bg-[#b52222] hover:bg-[#c82828] disabled:opacity-50 rounded-md cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Descargar flyer PNG</span>
            </button>
          </div>
        </header>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <button
            type="button"
            onClick={() => setMode('cover')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'cover'
                ? 'bg-[#b52222] border-[#c98b3e]/60 text-[#eef2f3]'
                : 'bg-[#15212b] border-[#b9c5cb]/15 text-[#b9c5cb] hover:border-[#b9c5cb]/35 hover:text-[#eef2f3]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Slide 1 · Portada ilustrada</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('gameplay')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === 'gameplay'
                ? 'bg-[#b52222] border-[#c98b3e]/60 text-[#eef2f3]'
                : 'bg-[#15212b] border-[#b9c5cb]/15 text-[#b9c5cb] hover:border-[#b9c5cb]/35 hover:text-[#eef2f3]'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Slides de campaña · Capturas reales</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 items-start">
          {/* Left: Live Rendered Canvas */}
          <div className="bg-[#15212b] border border-[#b9c5cb]/15 rounded-md p-4 flex flex-col items-center">
            {loadError ? (
              <div className="py-16 text-center text-sm text-[#c98b3e]">
                No se pudo cargar la ilustración del flyer.
              </div>
            ) : !assetsReady || (mode === 'gameplay' && capturingShot) ? (
              <div className="py-20 text-center text-sm text-[#b9c5cb]">
                {mode === 'gameplay'
                  ? 'Capturando escena real del juego…'
                  : 'Renderizando flyer en alta resolución…'}
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                className="max-w-full max-h-[70vh] w-auto h-auto rounded-sm border border-[#b9c5cb]/15"
              />
            )}
            <div className="mt-3 text-xs text-[#b9c5cb] font-mono tabular-nums">
              {activeSpec.platformHint}
            </div>
          </div>

          {/* Right: Controls & Social Copies */}
          <div className="space-y-5">
            <div className="bg-[#15212b] border border-[#b9c5cb]/15 rounded-md p-4 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#c98b3e] mb-2">Formato adaptable</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {FORMATS.map((fmt) => {
                    const active = fmt.id === selectedFormat;
                    return (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setSelectedFormat(fmt.id)}
                        className={`text-left px-3.5 py-2.5 min-h-[44px] rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1b2934] border-[#c98b3e] text-[#eef2f3]'
                            : 'bg-[#101920] border-[#b9c5cb]/15 text-[#b9c5cb] hover:border-[#b9c5cb]/35 hover:text-[#eef2f3]'
                        }`}
                      >
                        <div className="text-xs font-semibold">{fmt.label}</div>
                        <div className="text-[11px] text-[#8b9ba4] mt-0.5 tabular-nums">{fmt.platformHint}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {mode === 'gameplay' && (
                <div className="border-t border-[#b9c5cb]/12 pt-4 space-y-3.5">
                  <div>
                    <div className="text-xs font-semibold text-[#c98b3e] mb-2">
                      Escena capturada del motor del juego
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                      {GAMEPLAY_PRESETS.map((preset) => {
                        const active = selectedSceneId === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => handleSelectPreset(preset)}
                            className={`text-left px-3 py-2 min-h-[42px] rounded-md border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#1b2934] border-[#c98b3e] text-[#eef2f3]'
                                : 'bg-[#101920] border-[#b9c5cb]/15 text-[#b9c5cb] hover:border-[#b9c5cb]/35 hover:text-[#eef2f3]'
                            }`}
                          >
                            <div className="text-xs font-semibold">{preset.tabLabel}</div>
                            <div className="text-[11px] text-[#8b9ba4]">{preset.title}</div>
                          </button>
                        );
                      })}
                    </div>

                    <input
                      ref={uploadInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleUploadCustomShot}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => uploadInputRef.current?.click()}
                      className="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-3 py-2 min-h-[40px] text-xs font-medium text-[#b9c5cb] hover:text-[#eef2f3] bg-[#101920] hover:bg-[#1b2934] border border-dashed border-[#b9c5cb]/25 rounded-md cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5 text-[#c98b3e]" />
                      <span>Opcional: subir otra captura propia</span>
                    </button>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div>
                      <label htmlFor="gp-kicker" className="block text-[11px] text-[#b9c5cb] mb-1">
                        Epígrafe superior
                      </label>
                      <input
                        id="gp-kicker"
                        type="text"
                        value={kickerText}
                        onChange={(e) => setKickerText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#101920] text-[#eef2f3] border border-[#b9c5cb]/20 rounded focus:outline-none focus:border-[#c98b3e]"
                      />
                    </div>
                    <div>
                      <label htmlFor="gp-title" className="block text-[11px] text-[#b9c5cb] mb-1">
                        Título de la placa
                      </label>
                      <input
                        id="gp-title"
                        type="text"
                        value={titleText}
                        onChange={(e) => setTitleText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#101920] text-[#eef2f3] border border-[#b9c5cb]/20 rounded focus:outline-none focus:border-[#c98b3e]"
                      />
                    </div>
                    <div>
                      <label htmlFor="gp-subtitle" className="block text-[11px] text-[#b9c5cb] mb-1">
                        Bajada corta
                      </label>
                      <input
                        id="gp-subtitle"
                        type="text"
                        value={subtitleText}
                        onChange={(e) => setSubtitleText(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-[#101920] text-[#eef2f3] border border-[#b9c5cb]/20 rounded focus:outline-none focus:border-[#c98b3e]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Social Copies */}
            <div className="bg-[#15212b] border border-[#b9c5cb]/15 rounded-md p-4 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#c98b3e]">Copy sugerido · Instagram</span>
                <button
                  type="button"
                  onClick={() => handleCopy('ig')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#eef2f3] bg-[#1b2934] hover:bg-[#233442] border border-[#b9c5cb]/20 rounded cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKind === 'ig' ? <Check className="w-3.5 h-3.5 text-[#78b889]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKind === 'ig' ? 'Copiado' : 'Copiar IG'}</span>
                </button>
              </div>
              <p className="text-xs text-[#b9c5cb] whitespace-pre-line leading-relaxed bg-[#101920] p-3 rounded border border-[#b9c5cb]/12">
                {IG_COPY}
              </p>

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs font-semibold text-[#c98b3e]">Copy sugerido · X</span>
                <button
                  type="button"
                  onClick={() => handleCopy('x')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#eef2f3] bg-[#1b2934] hover:bg-[#233442] border border-[#b9c5cb]/20 rounded cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKind === 'x' ? <Check className="w-3.5 h-3.5 text-[#78b889]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKind === 'x' ? 'Copiado' : 'Copiar X'}</span>
                </button>
              </div>
              <p className="text-xs text-[#b9c5cb] whitespace-pre-line leading-relaxed bg-[#101920] p-3 rounded border border-[#b9c5cb]/12">
                {X_COPY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

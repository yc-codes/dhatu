// The preview and the download use the same vector print. All coordinates are in print space,
// so fine lines and the colophon stay sharp at any display or print size.
import { DEFAULT_PRESET, type Palette } from '@/lib/presets';
import { type Lab, lch, oklabToRgb } from './cosmic/palette';
import { landscape } from './ridge';

export const forms = ['Ridge', 'Fold', 'Spool', 'Loom'] as const;
export type PrintForm = (typeof forms)[number];

export const initialLayers = 8;

// Convert the registry's opaque OKLCH tokens into portable sRGB fills for SVG
// editors that do not implement CSS color-mix or OKLCH.
function pigment(token: string, weight = 1, other = token) {
  function parse(value: string) {
    const [lightness, chroma, hue] = value.slice(6, -1).trim().split(/\s+/).map(Number);
    return lch(lightness, chroma, hue);
  }
  const a = parse(token);
  const b = parse(other);
  const mixed = a.map((channel, i) => channel * weight + b[i] * (1 - weight)) as Lab;
  return `rgb(${oklabToRgb(mixed)
    .map((channel) => Math.round(channel * 255))
    .join(',')})`;
}

function impression(form: PrintForm, t: number) {
  if (form === 'Fold') {
    // A strip of paper with three creases. Each impression follows the same folds from a
    // slightly different point on the cut edge, bringing the silhouette into perspective.
    const x = 98 + 166 * t;
    return `M ${x} ${245 + 26 * t}
      L ${x + 142} ${88 - 14 * t}
      Q ${x + 154} ${74 - 14 * t} ${x + 161} ${91 - 14 * t}
      L ${x + 222} ${239 + 16 * t}
      Q ${x + 229} ${257 + 16 * t} ${x + 243} ${242 + 16 * t}
      L ${x + 385} ${84 + 26 * t}`;
  }
  if (form === 'Spool') {
    const rx = 90 + 36 * Math.sin(Math.PI * t);
    const cx = 265 + t * 226;
    const cy = 230 - t * 107;
    return `M ${cx - rx} ${cy}
      a ${rx} 83 -25 1 0 ${rx * 2} 0
      a ${rx} 83 -25 1 0 ${-rx * 2} 0 Z`;
  }
  const y = 106 + t * 140;
  return `M 70 ${y}
    C 153 ${y} 156 ${276 - 115 * t} 238 ${276 - 115 * t}
    S 331 ${66 + 132 * t} 403 ${66 + 132 * t}
    S 496 ${282 - 124 * t} 561 ${282 - 124 * t}
    S 635 ${y - 20} 690 ${y - 20}`;
}

function geometry(form: PrintForm, layers: number, palette: Palette, reverse: boolean) {
  const ink = pigment(palette.light.primary);
  const paper = pigment(palette.light['primary-foreground']);
  const [ground, line] = reverse ? [paper, ink] : [ink, paper];
  const paths = Array.from({ length: layers }, (_, i) => {
    const path = impression(form, i / (layers - 1));
    return `<path d="${path}"/>`;
  }).join('');
  return `
    <rect width="760" height="400" fill="${ground}"/>
    <g fill="none" stroke="${line}" stroke-width="${(form === 'Spool' ? 48 : 70) / layers}" stroke-linejoin="round">${paths}</g>
    <g fill="${line}">
      <text x="27" y="351" font-family="Georgia,serif" font-size="52" letter-spacing="-2.7">${form}</text>
      <path d="M28 365H732" fill="none" stroke="${line}" stroke-opacity=".55"/>
      <g font-family="monospace" font-size="10" letter-spacing=".75">
        <text x="28" y="383">DHATU PRINT STUDIO</text>
        <text x="732" y="383" text-anchor="end">${palette.label.toUpperCase()} / ${layers} LAYERS</text>
      </g>
    </g>
  `;
}

export function printSvg(form: PrintForm, layers: number, palette: Palette, reverse: boolean) {
  const { primary, foreground, destructive, warning, background } = palette.light;
  const ink = pigment(primary, 0.4, foreground);
  const cream = pigment(background, 0.88, warning);
  const sun = pigment(destructive, 0.72, warning);
  const drawing =
    form === 'Ridge'
      ? landscape(layers, {
          paper: reverse ? ink : cream,
          distant: reverse ? cream : pigment(primary),
          near: reverse ? cream : pigment(primary, 0.61, foreground),
          ink: reverse ? cream : ink,
          sun,
        })
      : geometry(form, layers, palette, reverse);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="760" height="400" viewBox="0 0 760 400">
    <title>${form} in ${palette.label}, ${layers} layers</title>
    ${drawing}
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <rect width="100%" height="100%" fill="none" opacity=".42" filter="url(#grain)" style="mix-blend-mode:overlay"/>
  </svg>`;
}

export function makePrint(form: PrintForm, layers: number, palette: Palette, reverse: boolean) {
  if (form === 'Ridge' && layers === initialLayers && palette.id === DEFAULT_PRESET.theme && !reverse)
    return '/ridge.svg';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(printSvg(form, layers, palette, reverse))}`;
}

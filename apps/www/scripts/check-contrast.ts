// Checks every full palette in registry.json against WCAG AA (4.5:1 for text), in light and dark.
// A palette is any `registry:theme` item that defines `background`. Run with `bun run contrast`.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

type Rgb = [number, number, number];
type Color = { rgb: Rgb; alpha: number; inGamut: boolean };
type Palette = Record<string, string>;

const AA = 4.5;

function parseOklch(value: string): { l: number; c: number; h: number; alpha: number } {
  const match = value.match(/^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\s*\)$/);
  if (!match) throw new Error(`Not an oklch() colour: ${value}`);
  const [, l, c, h, alpha] = match;
  return { l: Number(l), c: Number(c), h: Number(h), alpha: alpha === undefined ? 1 : Number(alpha) };
}

/** OKLab to linear sRGB. */
function oklabToLinear(l: number, a: number, b: number): Rgb {
  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];
}

function toLab(value: string): Rgb {
  const { l, c, h } = parseOklch(value);
  const hue = (h * Math.PI) / 180;
  return [l, c * Math.cos(hue), c * Math.sin(hue)];
}

function toColor(value: string): Color {
  const { l, c, h, alpha } = parseOklch(value);
  const hue = (h * Math.PI) / 180;
  const linear = oklabToLinear(l, c * Math.cos(hue), c * Math.sin(hue));
  const inGamut = linear.every((channel) => channel >= -0.002 && channel <= 1.002);
  return { rgb: linear.map((channel) => Math.min(1, Math.max(0, channel))) as Rgb, alpha, inGamut };
}

const encode = (channel: number) => (channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055);
const decode = (channel: number) => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);

/** Paints `top` over an opaque `bottom` the way a browser does: in gamma-encoded sRGB. */
function over(top: Rgb, alpha: number, bottom: Rgb): Rgb {
  return top.map((channel, i) => decode(encode(channel) * alpha + encode(bottom[i]) * (1 - alpha))) as Rgb;
}

const luminance = ([r, g, b]: Rgb) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function contrast(a: Rgb, b: Rgb) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Text token on surface token. Each pair is one a component paints.
const pairs: [text: string, surface: string][] = [
  ['foreground', 'background'],
  ['foreground', 'muted'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['primary-foreground', 'primary'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['success-foreground', 'success'],
  ['warning-foreground', 'warning'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'muted'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'popover'],
  ['sidebar-foreground', 'sidebar'],
  ['sidebar-primary-foreground', 'sidebar-primary'],
  ['sidebar-accent-foreground', 'sidebar-accent'],
  ['muted-foreground', 'sidebar'],
  // Coloured text on a plain surface: soft, outline and ghost buttons, links, field errors.
  ['primary', 'background'],
  ['primary', 'card'],
  ['primary', 'popover'],
  ['chart-series-2', 'card'],
  ['chart-series-3', 'card'],
  ['chart-series-4', 'card'],
  ['chart-series-5', 'card'],
  ['destructive', 'background'],
  ['destructive', 'card'],
  ['destructive', 'popover'],
  ['success', 'background'],
  ['success', 'card'],
  ['success', 'popover'],
];

// Coloured text on its own tint, as the soft variants paint it. 16% is the strongest tint in use.
const tints: [color: string, percent: number][] = [
  ['primary', 16],
  ['destructive', 16],
  ['success', 16],
  ['foreground', 16],
];

function check(palette: Palette) {
  const failures: string[] = [];
  const color = (token: string) => {
    const value = palette[token];
    if (!value) throw new Error(`missing token --${token}`);
    return toColor(value);
  };

  for (const [token, value] of Object.entries(palette)) {
    if (value.startsWith('oklch(') && !toColor(value).inGamut) failures.push(`--${token} ${value} is outside sRGB`);
  }

  for (const [text, surface] of pairs) {
    const ratio = contrast(color(text).rgb, color(surface).rgb);
    if (ratio < AA) failures.push(`--${text} on --${surface}: ${ratio.toFixed(2)}`);
  }

  for (const surface of ['background', 'card', 'popover']) {
    for (const [token, percent] of tints) {
      const tint = over(color(token).rgb, percent / 100, color(surface).rgb);
      const ratio = contrast(color(token).rgb, tint);
      if (ratio < AA) failures.push(`--${token} on its ${percent}% tint over --${surface}: ${ratio.toFixed(2)}`);
    }
    // Warning ink is a 50/50 OKLab mix with foreground, not the raw warning token.
    const warning = toLab(palette.warning);
    const foreground = toLab(palette.foreground);
    const mix = warning.map((channel, i) => (channel + foreground[i]) / 2) as Rgb;
    const ink = oklabToLinear(...mix).map((channel) => Math.min(1, Math.max(0, channel))) as Rgb;
    for (const percent of [0, 8, 10]) {
      const tint = over(color('warning').rgb, percent / 100, color(surface).rgb);
      const ratio = contrast(ink, tint);
      if (ratio < AA) failures.push(`warning ink on a ${percent}% warning tint over --${surface}: ${ratio.toFixed(2)}`);
    }
    const neutralTint = over(color('foreground').rgb, 0.08, color(surface).rgb);
    const neutralRatio = contrast(color('muted-foreground').rgb, neutralTint);
    if (neutralRatio < AA)
      failures.push(`--muted-foreground on an 8% foreground tint over --${surface}: ${neutralRatio.toFixed(2)}`);
    // Neutral text on the tints Alert and Toast use.
    for (const token of ['primary', 'destructive', 'success', 'warning']) {
      const tint = over(color(token).rgb, 0.1, color(surface).rgb);
      for (const text of ['foreground', 'muted-foreground']) {
        const ratio = contrast(color(text).rgb, tint);
        if (ratio < AA) failures.push(`--${text} on a 10% --${token} tint over --${surface}: ${ratio.toFixed(2)}`);
      }
    }
  }

  return failures;
}

const root = path.join(import.meta.dirname, '..');
const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
const themes = registry.items.filter(
  (item: { type: string; cssVars?: { light?: Palette } }) =>
    item.type === 'registry:theme' && item.cssVars?.light?.background,
);

let failed = false;
for (const theme of themes) {
  for (const mode of ['light', 'dark'] as const) {
    // A dark block lists only what changes, so it is read on top of the light one.
    const failures = check({ ...theme.cssVars.light, ...theme.cssVars[mode] });
    if (failures.length === 0) {
      console.log(`✓ ${theme.name} (${mode})`);
      continue;
    }
    failed = true;
    console.error(`✗ ${theme.name} (${mode})`);
    for (const failure of failures) console.error(`    ${failure}`);
  }
}

if (failed) process.exit(1);

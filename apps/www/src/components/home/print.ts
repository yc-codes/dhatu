// The preview and the download use the same vector print. All coordinates are in print space,
// so fine lines and the colophon stay sharp at any display or print size.
import { DEFAULT_PRESET, type Palette } from '@/lib/presets';
import { artwork, initialLayers, type PrintForm } from '@/registry/dhatu/lib/print-art';
import { type Lab, lch, oklabToRgb } from './cosmic/palette';

export { forms, initialLayers, type PrintForm } from '@/registry/dhatu/lib/print-art';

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

export function printSvg(form: PrintForm, layers: number, palette: Palette, reverse: boolean) {
  const { primary, foreground, destructive, warning, background } = palette.light;
  const ink = pigment(primary, 0.4, foreground);
  const cream = pigment(background, 0.88, warning);
  const sun = pigment(destructive, 0.72, warning);
  if (form !== 'Ridge') {
    const ground = pigment(primary);
    const line = pigment(palette.light['primary-foreground']);
    return artwork(form, layers, palette.label, {
      distant: reverse ? line : ground,
      paper: reverse ? ground : line,
      near: ink,
      ink,
      sun,
    });
  }
  return artwork(form, layers, palette.label, {
    paper: reverse ? ink : cream,
    distant: reverse ? cream : pigment(primary),
    near: reverse ? cream : pigment(primary, 0.61, foreground),
    ink: reverse ? cream : ink,
    sun,
  });
}

export function makePrint(form: PrintForm, layers: number, palette: Palette, reverse: boolean) {
  if (form === 'Ridge' && layers === initialLayers && palette.id === DEFAULT_PRESET.theme && !reverse)
    return '/ridge.svg';
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(printSvg(form, layers, palette, reverse))}`;
}

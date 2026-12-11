/** Derives the specimen's four colour roles (in OKLab) from one resolved primary colour. */

export type Lab = [number, number, number];
export interface Roles {
  core: Lab;
  primary: Lab;
  analog: Lab;
  dust: Lab;
}

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function rgbToOklab([r, g, b]: [number, number, number]): Lab {
  const [lr, lg, lb] = [r, g, b].map(toLinear);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function oklabToRgb([L, a, b]: Lab): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.min(1, Math.max(0, toGamma(Math.max(0, c))))) as [number, number, number];
}

export function lch(L: number, C: number, H: number): Lab {
  const h = (H * Math.PI) / 180;
  return [L, C * Math.cos(h), C * Math.sin(h)];
}

/** Roles follow the page's polarity: light on dark pages, ink on light ones. */
export function deriveRoles(rgb: [number, number, number], dark: boolean): Roles {
  const [, a, b] = rgbToOklab(rgb);
  const c = Math.min(0.2, Math.max(0.06, Math.hypot(a, b)));
  const H = (Math.atan2(b, a) * 180) / Math.PI;
  return dark
    ? {
        core: lch(0.9, c * 0.5, H - 10),
        primary: lch(0.76, c * 1.05, H),
        analog: lch(0.68, c * 0.95, H + 38),
        dust: lch(0.5, c * 0.6, H - 26),
      }
    : {
        core: lch(0.26, c * 0.9, H - 8),
        primary: lch(0.47, c * 1.15, H),
        analog: lch(0.55, c * 0.9, H + 34),
        dust: lch(0.72, c * 0.45, H - 20),
      };
}

export function rolesToRgb(roles: Roles) {
  return {
    core: oklabToRgb(roles.core),
    primary: oklabToRgb(roles.primary),
    analog: oklabToRgb(roles.analog),
    dust: oklabToRgb(roles.dust),
  };
}

/** Resolves any CSS colour (OKLCH, P3, hex…) to sRGB through a 1×1 canvas. */
export function resolveColor(value: string): [number, number, number] | null {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!context || !value) return null;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r / 255, g / 255, b / 255];
}

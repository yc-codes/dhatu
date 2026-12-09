// The theme preset model behind /create: the option lists, the URL format and the CSS generation.
// Plain TypeScript with no React and no registry import, so the server page, the client builder and
// any later tool (a CLI, a test) can share it.
//
// Every value that ends up in CSS comes from registry.json or from the fixed lists below, never from
// free text. `parsePreset` only ever returns ids from those lists, and `block` drops anything that
// could close a declaration or a style element, so the output is safe to put in a <style> element.

export type CssVars = Record<string, string>;

export interface Palette {
  /** URL value: `indigo`, `emerald`. */
  id: string;
  /** Registry item name, as used in the install command: `theme`, `theme-emerald`. */
  name: string;
  /** Short display name: `Indigo`, `Emerald`. */
  label: string;
  /** The registry item's title. */
  title: string;
  /** `:root` values. Also holds `radius`, `spacing`, `font-sans`, `font-mono` and the shadows. */
  light: CssVars;
  /** `.dark` values. */
  dark: CssVars;
  /** The `@theme inline` scale (radius steps, fonts, shadows). */
  theme: CssVars;
}

/** The registry's base palette is the item named `theme`; it has no colour in its name or title. */
const BASE_PALETTE = { name: 'theme', id: 'verdigris', label: 'Verdigris' };

export const RADIUS_OPTIONS = [
  // `0rem`, not `0`: the scale computes `calc(var(--radius) - 4px)`, which is invalid for a unitless zero.
  { id: '0', label: '0', value: '0rem' },
  { id: '0.25', label: '0.25', value: '0.25rem' },
  { id: '0.5', label: '0.5', value: '0.5rem' },
  { id: '0.75', label: '0.75', value: '0.75rem' },
  { id: '1', label: '1', value: '1rem' },
] as const;

export const CORNER_OPTIONS = [
  { id: 'round', label: 'Round' },
  { id: 'ios', label: 'iOS-style' },
] as const;

export const DENSITY_OPTIONS = [
  { id: 'compact', label: 'Compact', value: '0.225rem' },
  { id: 'default', label: 'Default', value: '0.25rem' },
  { id: 'comfortable', label: 'Comfortable', value: '0.275rem' },
] as const;

/** `stack` is what the copied CSS says. `null` keeps the palette's own font stack. */
export const FONT_OPTIONS = [
  { id: 'system', label: 'System', family: null, stack: null },
  { id: 'inter', label: 'Inter', family: 'Inter', stack: '"Inter", ui-sans-serif, system-ui, sans-serif' },
  { id: 'geist', label: 'Geist', family: 'Geist', stack: '"Geist", ui-sans-serif, system-ui, sans-serif' },
  {
    id: 'ibm-plex-sans',
    label: 'IBM Plex Sans',
    family: 'IBM Plex Sans',
    stack: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  },
  {
    id: 'source-serif-4',
    label: 'Source Serif 4',
    family: 'Source Serif 4',
    stack: '"Source Serif 4", ui-serif, Georgia, serif',
  },
] as const;

export type RadiusId = (typeof RADIUS_OPTIONS)[number]['id'];
export type DensityId = (typeof DENSITY_OPTIONS)[number]['id'];
export type FontId = (typeof FONT_OPTIONS)[number]['id'];
/** Font stacks by font id. The live preview passes the families `next/font` generated. */
export type FontStacks = Partial<Record<FontId, string>>;

export interface Preset {
  /** A palette id. */
  theme: string;
  radius: RadiusId;
  corners: (typeof CORNER_OPTIONS)[number]['id'];
  font: FontId;
  density: DensityId;
}

export const DEFAULT_PRESET: Preset = {
  theme: BASE_PALETTE.id,
  radius: '0.5',
  corners: 'round',
  font: 'system',
  density: 'default',
};

/** The query parameters, in the order they are written. */
export const PRESET_KEYS = ['theme', 'radius', 'corners', 'font', 'density'] as const;

// ── Palettes ────────────────────────────────────────────────────────────────────────────────────

interface RegistryItem {
  name: string;
  type?: string;
  title?: string;
  cssVars?: Partial<Record<'theme' | 'light' | 'dark', Partial<CssVars>>>;
}

/**
 * Picks the full palettes out of registry.json's items: the `registry:theme` items that define a
 * background. That leaves out `tokens`, which only adds a few extension tokens.
 */
function definedVars(vars: Partial<CssVars> = {}): CssVars {
  return Object.fromEntries(
    Object.entries(vars).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
  );
}

export function palettesFromRegistry(items: readonly RegistryItem[]): Palette[] {
  return items.flatMap((item) => {
    const { light, dark, theme } = item.cssVars ?? {};
    if (item.type !== 'registry:theme' || !light?.background || !dark) return [];
    const base = item.name === BASE_PALETTE.name;
    const id = base ? BASE_PALETTE.id : item.name.replace(/^theme-/, '');
    const title = item.title ?? item.name;
    const label = base ? BASE_PALETTE.label : title.includes(':') ? title.slice(title.indexOf(':') + 1).trim() : id;
    return [
      {
        id,
        name: item.name,
        label,
        title,
        light: definedVars(light),
        dark: definedVars(dark),
        theme: definedVars(theme),
      },
    ];
  });
}

export function findPalette(palettes: readonly Palette[], id: string): Palette {
  const palette = palettes.find((item) => item.id === id) ?? palettes[0];
  if (!palette) throw new Error('No theme palettes were found in registry.json');
  return palette;
}

// ── URL ─────────────────────────────────────────────────────────────────────────────────────────

type ParamSource = URLSearchParams | Record<string, string | string[] | undefined>;

function readParam(source: ParamSource, key: string): string | undefined {
  if (source instanceof URLSearchParams) return source.get(key) ?? undefined;
  const value = source[key];
  return Array.isArray(value) ? value[0] : value;
}

function pick<Id extends string>(options: readonly { id: Id }[], value: string | undefined, fallback: Id): Id {
  return options.find((option) => option.id === value)?.id ?? fallback;
}

/** Reads a preset from query parameters. A missing or unknown value falls back to its default. */
export function parsePreset(source: ParamSource, palettes: readonly Pick<Palette, 'id'>[]): Preset {
  return {
    theme: pick(palettes, readParam(source, 'theme'), DEFAULT_PRESET.theme),
    radius: pick(RADIUS_OPTIONS, readParam(source, 'radius'), DEFAULT_PRESET.radius),
    corners: pick(CORNER_OPTIONS, readParam(source, 'corners'), DEFAULT_PRESET.corners),
    font: pick(FONT_OPTIONS, readParam(source, 'font'), DEFAULT_PRESET.font),
    density: pick(DENSITY_OPTIONS, readParam(source, 'density'), DEFAULT_PRESET.density),
  };
}

/** The parameters a preset needs in its URL: only the ones that are not at their default. */
export function presetParams(preset: Preset): [key: string, value: string][] {
  return PRESET_KEYS.filter((key) => preset[key] !== DEFAULT_PRESET[key]).map((key) => [key, preset[key]]);
}

/** `/create?theme=emerald&radius=0.75`, or `/create` for the default preset. */
export function presetHref(preset: Preset, pathname = '/create'): string {
  const query = new URLSearchParams(presetParams(preset)).toString();
  return query ? `${pathname}?${query}` : pathname;
}

export function isDefaultPreset(preset: Preset): boolean {
  return presetParams(preset).length === 0;
}

// ── CSS ─────────────────────────────────────────────────────────────────────────────────────────

type Declarations = [name: string, value: string][];

const option = <T extends { id: string }>(options: readonly T[], id: string) =>
  options.find((item) => item.id === id) as T;

/**
 * The radius, spacing and font values the preset sets, limited to those that differ from the
 * palette's own. `fontStacks` replaces the clean font stacks, which is how the live preview points
 * at the families `next/font` generated.
 */
export function presetOverrides(preset: Preset, palette: Palette, fontStacks: FontStacks = {}): Declarations {
  const font = option(FONT_OPTIONS, preset.font);
  const values: [string, string | null][] = [
    ['radius', option(RADIUS_OPTIONS, preset.radius).value],
    ['spacing', option(DENSITY_OPTIONS, preset.density).value],
    ['font-sans', fontStacks[font.id] ?? font.stack],
  ];
  return values.filter((entry): entry is [string, string] => entry[1] !== null && entry[1] !== palette.light[entry[0]]);
}

/** The palette's `:root` values with the preset's overrides in place, in the palette's own order. */
function lightDeclarations(preset: Preset, palette: Palette, fontStacks?: FontStacks): Declarations {
  const overrides = new Map(presetOverrides(preset, palette, fontStacks));
  const merged = Object.entries(palette.light).map(([name, value]): [string, string] => {
    const override = overrides.get(name);
    overrides.delete(name);
    return [name, override ?? value];
  });
  return [...merged, ...overrides];
}

// Same test as scripts/build-tokens.ts: these are the tokens Tailwind gets a `--color-*` entry for.
const isColor = (value: string) => /^(oklch|oklab|rgb|hsl|color|#)/.test(value);

// A custom property name, and a value that cannot end its declaration, its rule or a style element.
const isSafe = ([name, value]: [string, string]) => /^[\w-]+$/.test(name) && !/[{}<>;]/.test(value);

const block = (selector: string, declarations: Declarations) =>
  `${selector} {\n${declarations
    .filter(isSafe)
    .map(([name, value]) => `  --${name}: ${value};`)
    .join('\n')}\n}`;

/** The font the visitor has to load, or `null` for the system stack. */
export function presetFontFamily(preset: Preset): string | null {
  return option(FONT_OPTIONS, preset.font).family;
}

/** One line that names the preset: `Emerald, radius 0.75rem, Geist, compact density`. */
export function describePreset(preset: Preset, palette: Palette): string {
  return [
    palette.label,
    `radius ${option(RADIUS_OPTIONS, preset.radius).value}`,
    ...(preset.corners === 'ios' ? ['iOS-style corners'] : []),
    option(FONT_OPTIONS, preset.font).label,
    `${option(DENSITY_OPTIONS, preset.density).label.toLowerCase()} density`,
  ].join(', ');
}

// Use the same rule in the live preview and both exports. These utilities use Dhatu's
// radius scale, while circular controls and pill badges use rounded-full.
function cornerRules(preset: Preset): string[] {
  if (preset.corners !== 'ios') return [];
  return [
    `@layer base {
  :where(.rounded-sm, .rounded-md, .rounded-lg, .rounded-xl, .rounded-s-md, .rounded-e-md) {
    corner-shape: squircle;
  }
}`,
  ];
}

/**
 * The complete CSS for a preset: `:root`, `.dark` and `@theme inline`, built the way
 * scripts/build-tokens.ts builds src/styles/dhatu.css. Paste it after `@import "tailwindcss"`.
 */
export function presetCss(preset: Preset, palette: Palette): string {
  const light = lightDeclarations(preset, palette);
  const family = presetFontFamily(preset);
  return [
    [
      `/* Dhatu preset: ${describePreset(preset, palette)}. */`,
      ...(family ? [`/* This only names "${family}". Load the font yourself, or the fallbacks are used. */`] : []),
    ].join('\n'),
    block(':root', light),
    block('.dark', Object.entries(palette.dark)),
    block('@theme inline', [
      ...light
        .filter(([, value]) => isColor(value))
        .map(([name]): [string, string] => [`color-${name}`, `var(--${name})`]),
      ...Object.entries(palette.theme),
    ]),
    ...cornerRules(preset),
  ].join('\n\n');
}

/** The short path: install the palette from the registry, then set only what the preset changes. */
export function presetInstallCommand(palette: Palette): string {
  return `bunx shadcn@latest add @dhatu/${palette.name}`;
}

/** Only the CSS to add after installing the selected palette. */
export function presetOverridesCss(preset: Preset, palette: Palette): string | null {
  const overrides = presetOverrides(preset, palette);
  const rules = cornerRules(preset);
  if (overrides.length) rules.unshift(block(':root', overrides));
  return rules.join('\n\n') || null;
}

/**
 * The CSS that applies a preset to the page it is on: the palette in `:root` and `.dark`, and the
 * body font, so popups in portals and the dark-mode class both follow it.
 * Palette-only previews can opt out of font changes.
 */
export function previewCss(preset: Preset, palette: Palette, fontStacks: FontStacks, applyFont = true): string {
  return [
    block(
      ':root',
      lightDeclarations(preset, palette, fontStacks).filter(([name]) => applyFont || !name.startsWith('font-')),
    ),
    block(
      '.dark',
      Object.entries(palette.dark).filter(([name]) => applyFont || !name.startsWith('font-')),
    ),
    ...cornerRules(preset),
    ...(applyFont ? ['body {\n  font-family: var(--font-sans);\n}'] : []),
  ].join('\n');
}

/** The names of the two custom properties that hold a palette's swatch colours. */
export function swatchVars(palette: Pick<Palette, 'id'>) {
  return { primary: `--swatch-${palette.id}-primary`, neutral: `--swatch-${palette.id}-neutral` };
}

/**
 * Custom properties for the palette picker's swatches (each palette's primary and a tinted grey),
 * with light values in `:root` and dark values in `.dark`, so the swatches follow the colour mode
 * without any `dark:` class.
 */
export function swatchCss(palettes: readonly Palette[]): string {
  const declarations = (mode: 'light' | 'dark') =>
    palettes.flatMap((palette): Declarations => {
      const names = swatchVars(palette);
      return [
        [names.primary.slice(2), palette[mode].primary ?? 'transparent'],
        [names.neutral.slice(2), palette[mode]['muted-foreground'] ?? 'transparent'],
      ];
    });
  return [block(':root', declarations('light')), block('.dark', declarations('dark'))].join('\n');
}

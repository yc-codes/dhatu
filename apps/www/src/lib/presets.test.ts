import { describe, expect, test } from 'bun:test';
import registry from '../../registry.json';
import {
  DEFAULT_PRESET,
  deserializePreset,
  findPalette,
  palettesFromRegistry,
  parsePreset,
  presetCss,
  presetHref,
  presetParams,
  previewCss,
  serializePreset,
  swatchCss,
} from './presets';

const palettes = palettesFromRegistry(registry.items);
const palette = findPalette(palettes, 'emerald');

describe('presets', () => {
  test('defaults, invalid IDs and array parameters', () => {
    expect(parsePreset({}, palettes)).toEqual(DEFAULT_PRESET);
    expect(
      parsePreset({ theme: 'indigo;}body{color:red}', radius: '9', font: 'unknown', density: 'invalid' }, palettes),
    ).toEqual(DEFAULT_PRESET);
    expect(parsePreset({ theme: ['emerald', 'rose'] }, palettes).theme).toBe('emerald');
  });

  test('Verdigris installs the base theme and saved Indigo links install the original palette', () => {
    const base = parsePreset({}, palettes);
    expect(base.theme).toBe('verdigris');
    expect(findPalette(palettes, base.theme).name).toBe('theme');
    const indigo = parsePreset(new URLSearchParams('theme=indigo'), palettes);
    expect(presetHref(indigo)).toBe('/create?theme=indigo');
    expect(findPalette(palettes, indigo.theme).name).toBe('theme-indigo');
  });

  test('URLs strip defaults and round-trip choices', () => {
    expect(presetParams(DEFAULT_PRESET)).toEqual([]);
    expect(presetHref(DEFAULT_PRESET)).toBe('/create?theme=verdigris');
    const preset = parsePreset(new URLSearchParams('theme=rose&radius=0.75&font=geist&density=compact'), palettes);
    expect(parsePreset(new URL(presetHref(preset), 'https://example.test').searchParams, palettes)).toEqual(preset);
  });

  test('every exported preset supplies the same foundation roles and spacing as a standalone install', () => {
    const tokens = registry.items.find((item) => item.name === 'tokens')?.cssVars;
    expect(tokens).toBeDefined();
    const roles = Object.entries(tokens?.light ?? {}).filter(([name]) => name.startsWith('dhatu-'));
    const spacing = Object.entries(tokens?.theme ?? {}).filter(([name]) => name.startsWith('spacing-'));
    expect(roles.length).toBeGreaterThan(0);
    expect(spacing.length).toBeGreaterThan(0);
    for (const palette of palettes) {
      const css = presetCss(DEFAULT_PRESET, palette);
      for (const [name, value] of [...roles, ...spacing]) {
        expect(css).toContain(`--${name}: ${value};`);
      }
    }
  });

  test('each palette exports five distinct chart colours in light and dark mode', () => {
    const tokens = registry.items.find((item) => item.name === 'tokens')?.cssVars;
    const series = ['chart-series-2', 'chart-series-3', 'chart-series-4', 'chart-series-5'] as const;
    for (const mode of ['light', 'dark'] as const) {
      for (const name of series) expect(tokens?.[mode]?.[name]).toBeDefined();
      for (const palette of palettes) {
        const css = presetCss(DEFAULT_PRESET, palette);
        const values = [palette[mode].primary];
        for (const name of series) {
          const colour = palette[mode][name];
          expect(css).toContain(`--${name}: ${colour};`);
          values.push(colour);
        }
        expect(new Set(values).size).toBe(5);
      }
    }
  });

  test('CSS drops invalid custom property values and names', () => {
    const unsafe = {
      ...palette,
      light: { ...palette.light, primary: 'red;}', 'bad;name': 'red', test: '</style>' },
      dark: { ...palette.dark, primary: 'blue{}' },
    };
    for (const css of [
      presetCss(DEFAULT_PRESET, unsafe),
      previewCss(DEFAULT_PRESET, unsafe, {}),
      swatchCss([unsafe]),
    ]) {
      expect(css).not.toContain('red;}');
      expect(css).not.toContain('bad;name');
      expect(css).not.toContain('</style>');
      expect(css).not.toContain('blue{}');
    }
  });

  test('the stored site theme round-trips and still reads a bare palette id', () => {
    const preset = { ...DEFAULT_PRESET, theme: 'emerald', radius: '0.5', density: 'compact' } as const;
    expect(serializePreset(DEFAULT_PRESET)).toBe('');
    expect(deserializePreset(serializePreset(preset), palettes)).toEqual(preset);
    expect(deserializePreset('emerald', palettes)).toEqual({ ...DEFAULT_PRESET, theme: 'emerald' });
    expect(deserializePreset('theme=emerald&radius=0.25', palettes)).toEqual({ ...DEFAULT_PRESET, theme: 'emerald' });
    expect(deserializePreset(null, palettes)).toEqual(DEFAULT_PRESET);
    expect(deserializePreset('theme=unknown&radius=9', palettes)).toEqual(DEFAULT_PRESET);
  });

  test('the full radius is a preset value like the others, and corner styles are gone', () => {
    const full = parsePreset({ radius: 'full', corners: 'ios' }, palettes);
    expect(full).toEqual({ ...DEFAULT_PRESET, radius: 'full' });
    expect(presetHref(full)).toBe('/create?radius=full');
    expect(presetCss(full, palette)).toContain('--radius: 1.75rem;');
    expect(presetCss(full, palette)).not.toContain('corner-shape');
  });

  test('homepage palette previews do not override fonts', () => {
    expect(previewCss(DEFAULT_PRESET, palette, {}, false)).not.toContain('--font-sans:');
    expect(previewCss(DEFAULT_PRESET, palette, {}, false)).not.toContain('font-family:');
    expect(previewCss(DEFAULT_PRESET, palette, {})).toContain('font-family: var(--font-sans)');
  });
});

test('studio typography and shadows survive sharing and CSS export', () => {
  const preset = parsePreset({ shadow: 'flat', scale: 'large', weight: 'strong' }, palettes);
  expect(parsePreset(new URL(presetHref(preset), 'https://example.test').searchParams, palettes)).toEqual(preset);
  for (const css of [previewCss(preset, palette, {}), presetCss(preset, palette)]) {
    expect(css).toContain('--dhatu-body: 1.125rem;');
    expect(css).toContain('--font-weight-medium: 600;');
    expect(css.match(/--shadow-xs: 0 0 transparent;/g)).toHaveLength(2);
  }
  expect(parsePreset({ scale: 'huge', weight: '700', shadow: 'unsafe' }, palettes)).toEqual(DEFAULT_PRESET);
});

test('comparison frames force both shadow and colour tokens independently of the browser theme', () => {
  const preset = { ...DEFAULT_PRESET, shadow: 'raised' } as const;
  const light = previewCss(preset, palette, {}, true, 'light');
  const dark = previewCss(preset, palette, {}, true, 'dark');
  expect(light).toContain(`--shadow-xs: ${palette.light['shadow-sm']};`);
  expect(light).not.toContain(`--shadow-xs: ${palette.dark['shadow-sm']};`);
  expect(dark).toContain(`--shadow-xs: ${palette.dark['shadow-sm']};`);
  expect(dark).toContain(`--background: ${palette.dark.background};`);
});

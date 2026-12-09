import { describe, expect, test } from 'bun:test';
import registry from '../../registry.json';
import {
  DEFAULT_PRESET,
  findPalette,
  palettesFromRegistry,
  parsePreset,
  presetCss,
  presetHref,
  presetParams,
  previewCss,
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
    expect(presetHref(DEFAULT_PRESET)).toBe('/create');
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

  test('homepage palette previews do not override fonts', () => {
    expect(previewCss(DEFAULT_PRESET, palette, {}, false)).not.toContain('--font-sans:');
    expect(previewCss(DEFAULT_PRESET, palette, {}, false)).not.toContain('font-family:');
    expect(previewCss(DEFAULT_PRESET, palette, {})).toContain('font-family: var(--font-sans)');
  });
});

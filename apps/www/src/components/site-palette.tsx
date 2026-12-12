'use client';

import { createContext, type ReactNode, useContext, useSyncExternalStore } from 'react';
import {
  DEFAULT_PRESET,
  deserializePreset,
  findPalette,
  isDefaultPreset,
  type Palette,
  type Preset,
  previewCss,
  serializePreset,
  swatchCss,
} from '@/lib/presets';

const storageKey = 'dhatu-site-palette';

interface SiteTheme {
  palettes: Palette[];
  palette: Palette;
  /** The visitor's choices. The font is never set here: the site keeps its own typefaces. */
  preset: Preset;
  update: (next: Partial<Preset>) => void;
  reset: () => void;
  selectPalette: (id: string) => void;
}

// Installation prompts and artwork reflect unsaved edits, including changes in a comparison frame.
export const PreviewTheme = createContext<{ palette: Palette; preset: Preset } | null>(null);
export function usePreviewTheme() {
  const site = useSitePalette();
  return useContext(PreviewTheme) ?? site;
}
const PaletteContext = createContext<SiteTheme | null>(null);

const changeEvent = 'dhatu-site-palette-change';
let fallback: string | undefined;

function readPreset() {
  if (fallback !== undefined) return fallback;
  try {
    return localStorage.getItem(storageKey) ?? '';
  } catch {
    return '';
  }
}

function subscribe(notify: () => void) {
  window.addEventListener(changeEvent, notify);
  window.addEventListener('storage', notify);
  return () => {
    window.removeEventListener(changeEvent, notify);
    window.removeEventListener('storage', notify);
  };
}

function store(next: Preset) {
  const value = serializePreset(next);
  try {
    localStorage.setItem(storageKey, value);
    fallback = undefined;
  } catch {
    fallback = value;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export function SitePalette({
  palettes,
  children,
  applyStyles = true,
}: {
  palettes: Palette[];
  children: ReactNode;
  applyStyles?: boolean;
}) {
  const serialized = useSyncExternalStore(subscribe, readPreset, () => '');
  const preset = deserializePreset(serialized, palettes);
  const palette = findPalette(palettes, preset.theme);
  const value: SiteTheme = {
    palettes,
    palette,
    preset,
    update: (next) => store({ ...preset, ...next }),
    reset: () => store(DEFAULT_PRESET),
    selectPalette: (theme) => store({ ...preset, theme }),
  };

  return (
    <PaletteContext.Provider value={value}>
      <style>{swatchCss(palettes)}</style>
      {applyStyles && !isDefaultPreset(preset) && <style>{previewCss(preset, palette, {}, false)}</style>}
      {children}
    </PaletteContext.Provider>
  );
}

export function useSitePalette() {
  const context = useContext(PaletteContext);
  if (!context) throw new Error('useSitePalette requires SitePalette');
  return context;
}

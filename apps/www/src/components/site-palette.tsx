'use client';

import { usePathname } from 'next/navigation';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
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

const PaletteContext = createContext<SiteTheme | null>(null);

/**
 * The theme a visitor picks for the site itself: a palette, a radius and a density. It is kept in browser storage and applied to `:root`, so every page and every
 * component on it follows.
 */
export function SitePalette({ palettes, children }: { palettes: Palette[]; children: ReactNode }) {
  const [preset, setPreset] = useState(DEFAULT_PRESET);
  const palette = findPalette(palettes, preset.theme);
  // The theme builder styles its page from its own URL.
  const builder = usePathname() === '/create';

  useEffect(() => {
    try {
      setPreset(deserializePreset(localStorage.getItem(storageKey), palettes));
    } catch {
      // Keep the default when browser storage is unavailable.
    }
  }, [palettes]);

  function store(next: Preset) {
    setPreset(next);
    try {
      localStorage.setItem(storageKey, serializePreset(next));
    } catch {
      // The selection still applies for this visit.
    }
  }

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
      {!builder && !isDefaultPreset(preset) && <style>{previewCss(preset, palette, {}, false)}</style>}
      {children}
    </PaletteContext.Provider>
  );
}

export function useSitePalette() {
  const context = useContext(PaletteContext);
  if (!context) throw new Error('useSitePalette requires SitePalette');
  return context;
}

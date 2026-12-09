'use client';

import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { DEFAULT_PRESET, findPalette, type Palette, previewCss } from '@/lib/presets';

const storageKey = 'dhatu-site-palette';
const PaletteContext = createContext<{ palette: Palette; selectPalette: (id: string) => void } | null>(null);

export function SitePalette({ palettes, children }: { palettes: Palette[]; children: ReactNode }) {
  const [theme, setTheme] = useState(DEFAULT_PRESET.theme);
  const palette = findPalette(palettes, theme);

  useEffect(() => {
    try {
      setTheme(localStorage.getItem(storageKey) ?? DEFAULT_PRESET.theme);
    } catch {
      // Keep the default when browser storage is unavailable.
    }
  }, []);

  function selectPalette(id: string) {
    setTheme(id);
    try {
      localStorage.setItem(storageKey, id);
    } catch {
      // The selection still applies for this visit.
    }
  }

  return (
    <PaletteContext.Provider value={{ palette, selectPalette }}>
      {palette.id !== DEFAULT_PRESET.theme && <style>{previewCss(DEFAULT_PRESET, palette, {}, false)}</style>}
      {children}
    </PaletteContext.Provider>
  );
}

export function useSitePalette() {
  const context = useContext(PaletteContext);
  if (!context) throw new Error('useSitePalette requires SitePalette');
  return context;
}

'use client';

import { createContext, type ReactNode, useContext, useSyncExternalStore } from 'react';
import { DEFAULT_PRESET, findPalette, type Palette, previewCss } from '@/lib/presets';

const storageKey = 'dhatu-site-palette';
const changeEvent = 'dhatu-site-palette-change';
const PaletteContext = createContext<{ palette: Palette; selectPalette: (id: string) => void } | null>(null);

// The selection lives outside React so separate React roots on one page (Astro islands) share it.
let selected: string | undefined;

function readTheme() {
  if (selected === undefined) {
    try {
      selected = localStorage.getItem(storageKey) ?? DEFAULT_PRESET.theme;
    } catch {
      // Keep the default when browser storage is unavailable.
      selected = DEFAULT_PRESET.theme;
    }
  }
  return selected;
}

function subscribe(notify: () => void) {
  window.addEventListener(changeEvent, notify);
  return () => window.removeEventListener(changeEvent, notify);
}

function selectPalette(id: string) {
  selected = id;
  try {
    localStorage.setItem(storageKey, id);
  } catch {
    // The selection still applies for this visit.
  }
  window.dispatchEvent(new Event(changeEvent));
}

/**
 * Provides the site palette. Render it in every React root that needs the palette; set `applyStyles` on one of them
 * per page, which writes the palette's CSS variables.
 */
export function SitePalette({
  palettes,
  children,
  applyStyles = true,
}: {
  palettes: Palette[];
  children: ReactNode;
  applyStyles?: boolean;
}) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_PRESET.theme);
  const palette = findPalette(palettes, theme);

  return (
    <PaletteContext.Provider value={{ palette, selectPalette }}>
      {applyStyles && palette.id !== DEFAULT_PRESET.theme && (
        <style>{previewCss(DEFAULT_PRESET, palette, {}, false)}</style>
      )}
      {children}
    </PaletteContext.Provider>
  );
}

export function useSitePalette() {
  const context = useContext(PaletteContext);
  if (!context) throw new Error('useSitePalette requires SitePalette');
  return context;
}

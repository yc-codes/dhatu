import type { FontStacks } from '@/lib/presets';

/**
 * `--font-sans` values for the live preview, by font id. The variables come from Astro's fonts API
 * (`astro.config.mjs`); `src/pages/create.astro` renders their `@font-face` rules without preloads, so no other page
 * ships them. Inter reuses the site's own `--font-inter`. Each variable already ends in a metric-matched fallback.
 */
export const previewFontStacks: FontStacks = {
  inter: 'var(--font-inter), ui-sans-serif, system-ui, sans-serif',
  geist: 'var(--font-create-geist), ui-sans-serif, system-ui, sans-serif',
  'ibm-plex-sans': 'var(--font-create-ibm-plex-sans), ui-sans-serif, system-ui, sans-serif',
  'source-serif-4': 'var(--font-create-source-serif-4), ui-serif, Georgia, serif',
};

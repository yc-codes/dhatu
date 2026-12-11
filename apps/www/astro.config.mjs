import { satteri } from '@astrojs/markdown-satteri';
import fumadocs from '@fumadocs/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { cloudflarePages } from './integrations/pages';

export default defineConfig({
  site: 'https://dhatu-9y2.pages.dev',
  build: { format: 'file' },
  trailingSlash: 'never',
  server: { port: 3000 },
  // Keep straight quotes, dashes and dots as written in the MDX source.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--dhatu-heading-font',
      weights: ['200 800'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Noto Serif Devanagari',
      cssVariable: '--dhatu-stamp-font',
      weights: [700],
      subsets: ['devanagari'],
      fallbacks: ['serif'],
    },
    // Extra typefaces for the theme builder. Home and docs also use Source Serif 4.
    {
      provider: fontProviders.google(),
      name: 'Geist',
      cssVariable: '--font-create-geist',
      weights: ['100 900'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'IBM Plex Sans',
      cssVariable: '--font-create-ibm-plex-sans',
      weights: ['100 700'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Source Serif 4',
      cssVariable: '--font-create-source-serif-4',
      weights: ['200 900'],
      subsets: ['latin'],
      fallbacks: ['serif'],
    },
  ],
  integrations: [
    fumadocs({ components: './src/components/mdx.tsx', includeProcessedMarkdown: true }),
    cloudflarePages(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

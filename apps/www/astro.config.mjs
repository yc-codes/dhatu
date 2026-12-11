import { satteri } from '@astrojs/markdown-satteri';
import vercel from '@astrojs/vercel';
import fumadocs from '@fumadocs/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';
import { markdownNegotiation } from './integrations/markdown-negotiation';

export default defineConfig({
  site: 'https://dhatu-ten.vercel.app',
  server: { port: 3000 },
  // Pages stay prerendered; only routes with `prerender = false` (`/api/search`) run as a Vercel function.
  adapter: vercel(),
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
    // Previewed by the theme builder only: src/pages/create.astro renders these, without preloads.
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
    markdownNegotiation(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

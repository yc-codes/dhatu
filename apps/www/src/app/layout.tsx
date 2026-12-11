import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import { SitePalette } from '@/components/site-palette';
import { palettesFromRegistry } from '@/lib/presets';
import { appDescription, appName, siteUrl } from '@/lib/shared';
import registry from '../../registry.json';

const palettes = palettesFromRegistry(registry.items);

const inter = Inter({
  subsets: ['latin'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--dhatu-heading-font',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: appName, template: `%s · ${appName}` },
  description: appDescription,
  icons: { icon: { url: '/dhatu-icon.svg', sizes: 'any', type: 'image/svg+xml' } },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.className} ${manrope.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <SitePalette palettes={palettes}>
          <RootProvider>{children}</RootProvider>
        </SitePalette>
      </body>
    </html>
  );
}

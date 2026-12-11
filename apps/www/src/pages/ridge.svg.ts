import { initialLayers, printSvg } from '@/components/home/print';
import { DEFAULT_PRESET, findPalette, palettesFromRegistry } from '@/lib/presets';
import registry from '../../registry.json';

// The initial print is a cacheable file, keeping its paths out of the page HTML.
export function GET() {
  const palette = findPalette(palettesFromRegistry(registry.items), DEFAULT_PRESET.theme);
  return new Response(printSvg('Ridge', initialLayers, palette, false), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
}

import type { Metadata } from 'next';
import { PresetBuilder } from '@/components/create/preset-builder';
import { palettesFromRegistry, parsePreset } from '@/lib/presets';
import registry from '../../../../registry.json';
import { previewFontStacks } from './fonts';

export const metadata: Metadata = {
  title: 'Create a theme',
  description:
    'Pick a palette, radius, font and density, watch Dhatu components restyle live, then copy the CSS or share the link.',
};

// registry.json stays on the server. The builder gets the palettes only: six sets of CSS variables.
const palettes = palettesFromRegistry(registry.items);

export default async function CreatePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Parsed here so that a shared link is already themed in the HTML the server sends.
  const initial = parsePreset(await searchParams, palettes);
  return <PresetBuilder palettes={palettes} initial={initial} fontStacks={previewFontStacks} />;
}

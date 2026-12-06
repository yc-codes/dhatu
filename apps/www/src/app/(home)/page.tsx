import { HomeShowcase } from '@/components/home/showcase';
import { palettesFromRegistry } from '@/lib/presets';
import { appDescription } from '@/lib/shared';
import registry from '../../../registry.json';

const palettes = palettesFromRegistry(registry.items);

export default function HomePage() {
  return <HomeShowcase palettes={palettes} description={appDescription} />;
}

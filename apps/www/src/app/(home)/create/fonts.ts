import { Geist, IBM_Plex_Sans, Inter, Source_Serif_4 } from 'next/font/google';
import type { FontStacks } from '@/lib/presets';

// The fonts the preset builder can preview. They are declared here, in the route, so that no other
// page ships their @font-face rules. None is preloaded: the default preset uses the system stack,
// and a font that a visitor picks (or a shared link names) swaps in when it has loaded.
const inter = Inter({ subsets: ['latin'], display: 'swap', preload: false });
const geist = Geist({ subsets: ['latin'], display: 'swap', preload: false });
const ibmPlexSans = IBM_Plex_Sans({ subsets: ['latin'], display: 'swap', preload: false });
const sourceSerif = Source_Serif_4({ subsets: ['latin'], display: 'swap', preload: false });

/**
 * `--font-sans` values for the live preview, by font id. `next/font` names its families itself
 * (with a metric-matched fallback), so these differ from the clean stacks in the CSS a visitor copies.
 */
export const previewFontStacks: FontStacks = {
  inter: `${inter.style.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  geist: `${geist.style.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  'ibm-plex-sans': `${ibmPlexSans.style.fontFamily}, ui-sans-serif, system-ui, sans-serif`,
  'source-serif-4': `${sourceSerif.style.fontFamily}, ui-serif, Georgia, serif`,
};

'use client';

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Provider, type ProviderProps } from '@/components/provider';
import { SitePalette } from '@/components/site-palette';
import { baseOptions } from '@/lib/layout.shared';
import type { Palette } from '@/lib/presets';

import { PresetBuilder } from './preset-builder';

/** The React island of the theme builder. The preset is read from the URL in the browser. */
export function CreatePage({ palettes, ...props }: ProviderProps & { palettes: Palette[] }) {
  return (
    <Provider {...props}>
      <SitePalette palettes={palettes} applyStyles={false}>
        <HomeLayout {...baseOptions()}>
          <PresetBuilder />
        </HomeLayout>
      </SitePalette>
    </Provider>
  );
}

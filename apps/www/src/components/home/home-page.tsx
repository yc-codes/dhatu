'use client';

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Provider, type ProviderProps } from '@/components/provider';
import { SitePalette } from '@/components/site-palette';
import { baseOptions } from '@/lib/layout.shared';
import type { Palette } from '@/lib/presets';
import type { ComponentGroup } from '@/lib/source';
import { HomeShowcase } from './showcase';

/** The React island of the home page: the home layout and every section, which share the site palette. */
export function HomePage({
  palettes,
  groups,
  ...props
}: ProviderProps & { palettes: Palette[]; groups: ComponentGroup[] }) {
  return (
    <Provider {...props}>
      <SitePalette palettes={palettes}>
        <HomeLayout {...baseOptions()}>
          <HomeShowcase groups={groups} />
        </HomeLayout>
      </SitePalette>
    </Provider>
  );
}

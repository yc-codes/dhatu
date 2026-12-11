'use client';

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { Provider, type ProviderProps } from '@/components/provider';
import { SitePalette } from '@/components/site-palette';
import { baseOptions } from '@/lib/layout.shared';
import type { Palette } from '@/lib/presets';
import { HomeShowcase } from './showcase';

/** The React island of the home page: the home layout and every section, which share the site palette. */
export function HomePage({
  palettes,
  separatorSource,
  ...props
}: ProviderProps & { palettes: Palette[]; separatorSource: string }) {
  return (
    <Provider {...props}>
      <SitePalette palettes={palettes}>
        <HomeLayout {...baseOptions()}>
          <HomeShowcase palettes={palettes} separatorSource={separatorSource} />
        </HomeLayout>
      </SitePalette>
    </Provider>
  );
}

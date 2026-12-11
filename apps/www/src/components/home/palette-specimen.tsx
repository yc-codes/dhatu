'use client';

import Link from 'fumadocs-core/link';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PaletteSwatches } from '@/components/palette-swatches';
import { useSitePalette } from '@/components/site-palette';
import { presetHref } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/registry/dhatu/ui/button';

import type { Scene } from './cosmic/engine';
import { CosmicSpecimen } from './cosmic-specimen';

export function PaletteSpecimen() {
  const { palette, preset } = useSitePalette();
  const theme = palette.id;
  // Each visit shows one of the two scenes at random; ?motion=hopf or ?motion=attractor pins one.
  // Picked after hydration so the server and client render the same markup.
  const [scene, setScene] = useState<Scene>();
  useEffect(() => {
    const motion = new URLSearchParams(window.location.search).get('motion');
    setScene(motion === 'hopf' || motion === 'attractor' ? motion : Math.random() < 0.5 ? 'hopf' : 'attractor');
  }, []);
  return (
    <section
      aria-label="Live palette specimen"
      className="mx-auto grid w-full min-w-0 max-w-md justify-items-center gap-3 lg:max-w-xl"
    >
      {scene ? <CosmicSpecimen key={scene} theme={theme} scene={scene} /> : <div className="aspect-square w-full" />}
      <div className="grid max-w-full justify-items-center gap-1">
        <PaletteSwatches className="justify-center" />
        <Link
          href={presetHref(preset)}
          className={cn(buttonVariants({ size: 'sm', variant: 'link', intent: 'neutral' }), 'px-0')}
        >
          {palette.label} theme
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

'use client';

import Link from 'fumadocs-core/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSitePalette } from '@/components/site-palette';
import { DEFAULT_PRESET, type Palette, presetHref, swatchCss, swatchVars } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';

import type { Scene } from './cosmic/engine';
import { CosmicSpecimen } from './cosmic-specimen';

export function PaletteSpecimen({ palettes }: { palettes: Palette[] }) {
  const { palette, selectPalette } = useSitePalette();
  const theme = palette.id;
  const preset = { ...DEFAULT_PRESET, theme };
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
      <style>{swatchCss(palettes)}</style>
      {scene ? <CosmicSpecimen key={scene} theme={theme} scene={scene} /> : <div className="aspect-square w-full" />}
      <div className="grid max-w-full justify-items-center gap-1">
        <fieldset className="flex min-w-0 flex-wrap justify-center">
          <legend className="sr-only">Choose a page palette</legend>
          {palettes.map((item) => (
            <Button
              variant="ghost"
              intent="neutral"
              key={item.id}
              type="button"
              aria-label={item.label}
              title={item.label}
              aria-pressed={theme === item.id}
              onClick={() => selectPalette(item.id)}
              className="grid size-8 cursor-pointer place-items-center p-0 rounded-md focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span
                style={{ backgroundColor: `var(${swatchVars(item).primary})` }}
                className={cn(
                  'grid size-5 place-items-center rounded-full text-primary-foreground',
                  theme === item.id && 'ring-2 ring-ring ring-offset-2 ring-offset-card',
                )}
              >
                {theme === item.id && <Check className="size-4" aria-hidden="true" />}
              </span>
            </Button>
          ))}
        </fieldset>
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

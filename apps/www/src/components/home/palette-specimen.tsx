'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  DEFAULT_PRESET,
  findPalette,
  type Palette,
  presetHref,
  previewCss,
  swatchCss,
  swatchVars,
} from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';

export function PaletteSpecimen({ palettes }: { palettes: Palette[] }) {
  const [theme, setTheme] = useState(DEFAULT_PRESET.theme);
  const palette = findPalette(palettes, theme);
  const preset = { ...DEFAULT_PRESET, theme };
  return (
    <section
      aria-label="Live palette specimen"
      className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground sm:max-w-md lg:max-w-[27rem] lg:justify-self-end"
    >
      <style>{swatchCss(palettes)}</style>
      {theme !== DEFAULT_PRESET.theme && <style>{previewCss(preset, palette, {}, false)}</style>}
      <div className="grid grid-cols-[minmax(0,1fr)_6rem] sm:grid-cols-[minmax(0,1fr)_7rem]">
        <div className="grid content-center gap-2 p-4 sm:p-5">
          <span lang="sa" className="font-serif text-5xl leading-none sm:text-6xl">
            धातु
          </span>
          <span className={`${typeScale.caption} font-mono text-muted-foreground`}>dhātu · root, element</span>
        </div>
        <div className="grid content-center justify-items-center gap-1 bg-primary px-2 py-3 text-primary-foreground">
          <span aria-hidden="true" className="font-serif text-4xl leading-none">
            ध
          </span>
          <span className={`${typeScale.caption} font-mono`}>{palette.label}</span>
        </div>
      </div>
      <div className="@container border-t border-border bg-muted/40">
        <div className="flex flex-wrap items-center justify-between gap-x-1 px-4 py-1.5 sm:px-5">
          <fieldset className="-ms-1.5 flex min-w-0">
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
                onClick={() => setTheme(item.id)}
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
            <span className="@min-[20rem]:@max-[24rem]:sr-only">Theme builder</span>
            <span aria-hidden="true" className="hidden @min-[20rem]:@max-[24rem]:inline">
              Builder
            </span>
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

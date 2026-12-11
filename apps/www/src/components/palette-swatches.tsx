'use client';

import { Check } from 'lucide-react';
import { useSitePalette } from '@/components/site-palette';
import { swatchVars } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/dhatu/ui/button';

/** One round swatch per palette. Choosing one restyles the whole site. */
export function PaletteSwatches({ className }: { className?: string }) {
  const { palettes, palette, selectPalette } = useSitePalette();
  return (
    <fieldset className={cn('flex min-w-0 flex-wrap', className)}>
      <legend className="sr-only">Colour palette</legend>
      {palettes.map((item) => (
        <Button
          variant="ghost"
          intent="neutral"
          key={item.id}
          type="button"
          aria-label={item.label}
          title={item.label}
          aria-pressed={palette.id === item.id}
          onClick={() => selectPalette(item.id)}
          className="grid size-8 cursor-pointer place-items-center rounded-md p-0"
        >
          <span
            style={{ backgroundColor: `var(${swatchVars(item).primary})` }}
            className={cn(
              'grid size-5 place-items-center rounded-full text-primary-foreground',
              palette.id === item.id && 'outline-2 outline-offset-2 outline-ring',
            )}
          >
            {palette.id === item.id && <Check className="size-4" aria-hidden="true" />}
          </span>
        </Button>
      ))}
    </fieldset>
  );
}

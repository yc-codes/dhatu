'use client';

import Link from 'fumadocs-core/link';
import { ArrowUpRight, Palette, RotateCcw } from 'lucide-react';
import { PaletteSwatches } from '@/components/palette-swatches';
import { useSitePalette } from '@/components/site-palette';
import { DENSITY_OPTIONS, isDefaultPreset, presetHref, RADIUS_OPTIONS } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/dhatu/ui/popover';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div className="grid gap-1.5">
      <span className={cn(typeScale.caption, 'font-medium text-muted-foreground')}>{label}</span>
      <ToggleGroup
        size="sm"
        variant="ghost"
        aria-label={label}
        value={[value]}
        // Pressing the selected item again would clear the group; one option always applies.
        onValueChange={(next) => next[0] && onChange(next[0])}
        className="flex rounded-lg bg-muted p-0.5"
      >
        {options.map((option) => (
          <ToggleItem key={option.id} value={option.id} className="flex-1 px-2">
            {option.label}
          </ToggleItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

/**
 * The top bar's theme control. Its choices restyle the site and every component on it, and carry
 * over to the theme builder, which adds fonts and the CSS to copy.
 */
export function ThemeCustomizer() {
  const { preset, update, reset } = useSitePalette();
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            size="sm"
            variant="ghost"
            intent="neutral"
            className="size-8 p-0 text-muted-foreground hover:text-foreground"
            aria-label="Customize theme"
            title="Customize theme"
          >
            <Palette />
          </Button>
        }
      />
      <PopoverPopup size="lg" align="end" sideOffset={8} className="grid w-80 gap-4 rounded-xl">
        <div className="flex items-center justify-between gap-2">
          <PopoverTitle>Customize</PopoverTitle>
          <Button
            size="sm"
            variant="ghost"
            intent="neutral"
            disabled={isDefaultPreset(preset)}
            onClick={reset}
            className={cn(typeScale.caption, '-my-1 -me-2 gap-1 px-2')}
          >
            <RotateCcw data-icon="inline-start" />
            Reset
          </Button>
        </div>
        <div className="grid gap-1.5">
          <span className={cn(typeScale.caption, 'font-medium text-muted-foreground')}>Colour</span>
          <PaletteSwatches className="-mx-1.5" />
        </div>
        <Choice
          label="Radius"
          value={preset.radius}
          options={RADIUS_OPTIONS}
          onChange={(radius) => update({ radius })}
        />
        <Choice
          label="Density"
          value={preset.density}
          options={DENSITY_OPTIONS}
          onChange={(density) => update({ density })}
        />
        <Link
          href={presetHref(preset)}
          className={cn(
            buttonVariants({ size: 'sm', variant: 'link', intent: 'neutral' }),
            typeScale.caption,
            'justify-self-start px-0',
          )}
        >
          Fonts and export in the theme builder
          <ArrowUpRight aria-hidden="true" />
        </Link>
      </PopoverPopup>
    </Popover>
  );
}

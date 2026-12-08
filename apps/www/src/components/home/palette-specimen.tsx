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
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';

const checks = ['Set the palette', 'Review type scale', 'Check focus rings'];
export function PaletteSpecimen({ palettes }: { palettes: Palette[] }) {
  const [theme, setTheme] = useState(DEFAULT_PRESET.theme);
  const [complete, setComplete] = useState([true, true, false]);
  const done = complete.filter(Boolean).length;
  const palette = findPalette(palettes, theme);
  const preset = { ...DEFAULT_PRESET, theme };
  return (
    <section
      aria-label="Live palette specimen"
      className="min-w-0 rounded-xl border border-border bg-card text-card-foreground"
    >
      <style>{swatchCss(palettes)}</style>
      {theme !== DEFAULT_PRESET.theme && <style>{previewCss(preset, palette, {}, false)}</style>}
      <div className="relative isolate overflow-hidden rounded-t-xl bg-primary px-page-gutter py-5 text-primary-foreground">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-1 [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:2.5rem_2.5rem] opacity-10"
        />
        <p className="font-mono text-xs">--primary / --primary-foreground</p>
        <p lang="sa" className="py-3 text-center font-serif text-[clamp(4.75rem,8vw,7rem)] leading-none">
          धातु
        </p>
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-serif text-2xl italic">root, element</span>
          <span className="font-mono text-xs">{palette.label}</span>
        </div>
      </div>
      <div className="grid gap-4 border-b border-border p-4 sm:grid-cols-[1fr_1.2fr] sm:p-5">
        <div className="flex flex-col items-start justify-between gap-4">
          <div>
            <Badge intent={done === 3 ? 'success' : 'primary'}>{done === 3 ? 'Ready' : 'In review'}</Badge>
            <h2 className={`${typography.sectionTitle} mt-2`}>Theme review</h2>
          </div>
          <Progress value={Math.round((done / 3) * 100)} className="w-full">
            <ProgressLabel>Checklist</ProgressLabel>
            <ProgressValue />
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
        </div>
        <div className="grid divide-y divide-border">
          {checks.map((label, i) => (
            <label key={label} className="flex items-center gap-3 py-2 text-sm">
              <Checkbox
                checked={complete[i]}
                onCheckedChange={(v) => setComplete((prev) => prev.map((old, j) => (j === i ? v : old)))}
              />
              {label}
            </label>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 p-3">
        <fieldset className="flex flex-wrap">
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
              className="grid size-10 p-0 cursor-pointer place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-ring"
            >
              <span
                style={{ backgroundColor: `var(${swatchVars(item).primary})` }}
                className="grid size-6 place-items-center rounded-full text-primary-foreground"
              >
                {theme === item.id && <Check className="size-4" aria-hidden="true" />}
              </span>
            </Button>
          ))}
        </fieldset>
        <Link href={presetHref(preset)} className={buttonVariants({ size: 'sm', variant: 'link', intent: 'neutral' })}>
          Theme builder <ArrowUpRight />
        </Link>
      </div>
      <p className={`${typography.caption} border-t border-border px-4 py-3 text-muted-foreground`}>
        Choose a palette to recolour the page, including its dialogs and menus.
      </p>
    </section>
  );
}

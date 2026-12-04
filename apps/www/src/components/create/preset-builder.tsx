'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import {
  DENSITY_OPTIONS,
  FONT_OPTIONS,
  type FontStacks,
  findPalette,
  type Palette,
  type Preset,
  parsePreset,
  presetCss,
  presetHref,
  previewCss,
  RADIUS_OPTIONS,
} from '@/lib/presets';
import { Button } from '@/registry/dhatu/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';
import { Switch } from '@/registry/dhatu/ui/switch';

export function PresetBuilder({
  palettes,
  initial,
  fontStacks,
}: {
  palettes: Palette[];
  initial: Preset;
  fontStacks: FontStacks;
}) {
  const params = useSearchParams();
  const preset = params ? parsePreset(new URLSearchParams(params), palettes) : initial;
  const palette = findPalette(palettes, preset.theme);
  const css = presetCss(preset, palette);
  const [status, setStatus] = useState('');
  const controls = [
    { key: 'theme', label: 'Palette', options: palettes },
    { key: 'radius', label: 'Corner radius (rem)', options: RADIUS_OPTIONS },
    { key: 'font', label: 'Typeface', options: FONT_OPTIONS },
    { key: 'density', label: 'Density', options: DENSITY_OPTIONS },
  ] as const;

  async function copy(value: string, success: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(success);
    } catch {
      setStatus('Copy manually from the CSS below or the address bar.');
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12 text-foreground">
      <style>{previewCss(preset, palette, fontStacks)}</style>
      <h1 className="mb-8 text-3xl font-semibold">Create a theme</h1>
      <div className="grid items-start gap-8 md:grid-cols-2">
        <div className="grid gap-4">
          {controls.map(({ key, label, options }) => (
            <label key={key} className="grid gap-1 text-sm font-medium">
              {label}
              <select
                className="rounded-md border border-input bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-ring"
                value={preset[key]}
                onChange={(event) => {
                  window.history.replaceState(null, '', presetHref({ ...preset, [key]: event.target.value }));
                  setStatus('');
                }}
              >
                {options.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Choose which workspace updates reach your inbox.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <label className="flex items-center justify-between gap-4">
              Weekly digest <Switch defaultChecked />
            </label>
            <label className="flex items-center justify-between gap-4">
              Product updates <Switch />
            </label>
          </CardContent>
        </Card>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button onClick={() => copy(css, 'CSS copied.')}>Copy theme CSS</Button>
        <Button variant="outline" onClick={() => copy(window.location.href, 'Link copied.')}>
          Copy preset link
        </Button>
        <span role="status" className="text-sm">
          {status}
        </span>
      </div>
      <details className="mt-6">
        <summary className="cursor-pointer">Theme CSS</summary>
        <pre className="mt-3 overflow-auto rounded-md bg-muted p-4 text-xs">{css}</pre>
      </details>
    </main>
  );
}

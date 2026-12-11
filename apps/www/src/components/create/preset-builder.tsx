'use client';

import { ThemeSwitch } from 'fumadocs-ui/layouts/shared/slots/theme-switch';
import { Braces, Check, ChevronDown, Columns2, Link2, RotateCcw, Shuffle, SlidersHorizontal } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';
import { useSitePalette } from '@/components/site-palette';
import {
  DEFAULT_PRESET,
  DENSITY_OPTIONS,
  FONT_OPTIONS,
  type FontStacks,
  findPalette,
  isDefaultPreset,
  type Palette,
  PRESET_KEYS,
  type Preset,
  parsePreset,
  presetHref,
  previewCss,
  RADIUS_OPTIONS,
} from '@/lib/presets';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { Controls } from './controls';
import { ExportTheme } from './export-theme';
import { Surface, type View, views } from './surfaces';

const urlChange = 'dhatu-create-url-change';

function subscribeToUrl(notify: () => void) {
  window.addEventListener(urlChange, notify);
  window.addEventListener('popstate', notify);
  document.addEventListener('astro:page-load', notify);
  return () => {
    window.removeEventListener(urlChange, notify);
    window.removeEventListener('popstate', notify);
    document.removeEventListener('astro:page-load', notify);
  };
}

/**
 * The query string, or `null` while rendering on the server and hydrating. The page is static, so a shared link is
 * read in the browser; `update` writes the URL and notifies, which re-renders the builder from it.
 */
function useSearch() {
  return useSyncExternalStore(
    subscribeToUrl,
    () => window.location.search,
    () => null,
  );
}

function pick<T>(options: readonly T[]) {
  return options[Math.floor(Math.random() * options.length)];
}
export function PresetBuilder({
  palettes,
  initial,
  fontStacks,
}: {
  palettes: Palette[];
  initial: Preset;
  fontStacks: FontStacks;
}) {
  const search = useSearch();
  const params = search === null ? null : new URLSearchParams(search);
  const { preset: sitePreset } = useSitePalette();
  const hasPreset = params && PRESET_KEYS.some((key) => params.has(key));
  const preset = hasPreset ? parsePreset(new URLSearchParams(params), palettes) : params ? sitePreset : initial;
  const palette = findPalette(palettes, preset.theme);
  const [view, setView] = useState<View>('Overview');
  const [split, setSplit] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  function update(next: Partial<Preset>) {
    window.history.replaceState(window.history.state, '', presetHref({ ...preset, ...next }));
    window.dispatchEvent(new Event(urlChange));
    setShareStatus('');
  }
  function randomise() {
    update({
      theme: pick(palettes.filter((p) => p.id !== palette.id)).id,
      font: pick(FONT_OPTIONS).id,
      radius: pick(RADIUS_OPTIONS).id,
      density: pick(DENSITY_OPTIONS).id,
    });
  }
  async function share() {
    try {
      const href = new URL(presetHref(preset), window.location.href).href;
      window.history.replaceState(null, '', href);
      await navigator.clipboard.writeText(href);
      setShareStatus('Link copied');
    } catch {
      setShareStatus('Copy the link from the address bar.');
    }
  }
  const pane = params?.get('pane');
  const requestedView = views.find((v) => v === params?.get('view')) ?? 'Overview';
  if (pane === 'light' || pane === 'dark') {
    const colours = { ...palette.light, ...(pane === 'dark' ? palette.dark : {}) };
    return (
      <>
        <style>
          {`${previewCss(preset, palette, fontStacks)} #nd-nav{display:none} :root,.dark{color-scheme:${pane};${Object.entries(
            colours,
          )
            .filter(([, v]) => v.startsWith('oklch('))
            .map(([k, v]) => `--${k}:${v};`)
            .join('')}}`}
        </style>
        <Surface view={requestedView} palette={palette} />
      </>
    );
  }
  const sampleCss = (mode: 'light' | 'dark') =>
    palettes
      .flatMap((p) =>
        ['primary', 'background', 'muted', 'border', 'success', 'warning', 'destructive'].map(
          (k) => `--sample-${p.id}-${k}:${p[mode][k] ?? p.light[k]};`,
        ),
      )
      .join('');
  return (
    <main className="mx-auto w-full max-w-[100rem] px-3 pb-24 text-foreground sm:px-6 xl:px-10">
      <style>{previewCss(preset, palette, fontStacks)}</style>
      <style>{`:root{${sampleCss('light')}}.dark{${sampleCss('dark')}}`}</style>
      <header className="flex flex-wrap items-end justify-between gap-4 py-6 sm:py-8">
        <div>
          <h1 className={typography.pageTitle}>Theme studio</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Shape a palette, try it in a workspace, and take the CSS with you.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" intent="neutral" variant="outline" onClick={share}>
            {shareStatus === 'Link copied' ? <Check data-icon="inline-start" /> : <Link2 data-icon="inline-start" />}
            {shareStatus === 'Link copied' ? shareStatus : 'Share link'}
          </Button>
          <Button nativeButton={false} size="sm" render={<a href="#theme-export" />}>
            <Braces data-icon="inline-start" />
            Export theme
          </Button>
        </div>
        <span role="status" className={shareStatus.startsWith('Copy') ? 'w-full text-sm' : 'sr-only'}>
          {shareStatus}
        </span>
      </header>
      <div className="grid min-w-0 items-start gap-4 lg:grid-cols-[17.5rem_minmax(0,1fr)] xl:gap-6">
        <aside className="fixed inset-x-2 bottom-2 z-30 min-w-0 rounded-xl border border-border bg-card shadow-lg lg:sticky lg:inset-x-auto lg:bottom-auto lg:top-16 lg:shadow-xs">
          <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal size={16} />
              <h2 className={typography.label}>Theme controls</h2>
            </div>
            <Button
              size="sm"
              intent="neutral"
              variant="ghost"
              className="lg:hidden"
              aria-controls="studio-control-panel"
              aria-expanded={expanded}
              onClick={() => {
                const canvas = document.getElementById('studio-preview');
                if (!expanded && canvas && canvas.getBoundingClientRect().top > 80)
                  canvas.scrollIntoView({ block: 'start' });
                setExpanded(!expanded);
              }}
            >
              {expanded ? 'Close' : palette.label}
              <ChevronDown data-icon="inline-end" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              intent="neutral"
              aria-label="Reset theme"
              title="Reset theme"
              className="hidden lg:inline-flex"
              disabled={isDefaultPreset(preset)}
              onClick={() => update(DEFAULT_PRESET)}
            >
              <RotateCcw />
            </Button>
          </div>
          <div
            id="studio-control-panel"
            className={`${expanded ? 'block' : 'hidden'} max-h-[min(40dvh,24rem)] overflow-y-auto lg:block lg:max-h-[calc(100dvh-12rem)]`}
          >
            <Controls preset={preset} palettes={palettes} fontStacks={fontStacks} update={update} />
          </div>
          <div className={`${expanded ? 'flex' : 'hidden'} items-center gap-2 border-t border-border p-3 lg:flex`}>
            <Button className="flex-1" size="sm" intent="neutral" variant="outline" onClick={randomise}>
              <Shuffle data-icon="inline-start" />
              Randomise
            </Button>
            <Button
              size="sm"
              intent="neutral"
              variant="ghost"
              className="lg:hidden"
              disabled={isDefaultPreset(preset)}
              onClick={() => update(DEFAULT_PRESET)}
            >
              <RotateCcw data-icon="inline-start" />
              Reset
            </Button>
          </div>
        </aside>
        <div className="grid min-w-0 gap-4">
          <section
            id="studio-preview"
            aria-label="Live preview"
            className="scroll-mt-16 min-w-0 rounded-xl border border-border bg-muted/60"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-primary" />
                <h2 className={typography.label}>Live preview</h2>
                <span className="border-s border-border ps-2 font-mono text-xs">{palette.label}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant={split ? 'soft' : 'ghost'}
                  aria-pressed={split}
                  onClick={() => setSplit(!split)}
                >
                  <Columns2 />
                  Compare
                </Button>
                <ThemeSwitch className="focus-visible:outline-2 focus-visible:outline-ring" />
              </div>
            </div>
            <Tabs value={view} onValueChange={(v) => setView(v as View)} className="gap-0">
              <div className="overflow-x-auto">
                <TabsList aria-label="Workspace preview" className="min-w-max px-2">
                  {views.map((v) => (
                    <TabsTab key={v} value={v}>
                      {v}
                    </TabsTab>
                  ))}
                </TabsList>
              </div>
              {views.map((v) => (
                <TabsPanel value={v} key={v} className="min-h-[min(68dvh,55rem)] p-2 sm:p-4">
                  {split ? (
                    <div className="grid gap-3 md:grid-cols-2">
                      {(['light', 'dark'] as const).map((mode) => (
                        <section key={mode} className="min-w-0 overflow-hidden rounded-lg border border-border">
                          <h3 className="border-b border-border bg-card px-3 py-2 text-xs font-medium capitalize">
                            {mode}
                          </h3>
                          <iframe
                            title={`${mode} ${v} preview`}
                            className="block h-[min(70dvh,55rem)] w-full"
                            src={`${presetHref(preset)}&pane=${mode}&view=${v}`}
                          />
                        </section>
                      ))}
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-lg border border-border">
                      <Surface view={v} palette={palette} />
                    </div>
                  )}
                </TabsPanel>
              ))}
            </Tabs>
          </section>
          <ExportTheme palette={palette} preset={preset} />
        </div>
      </div>
    </main>
  );
}

import { Braces } from 'lucide-react';
import { CopyAction } from '@/components/copy-action';
import { InstallCommand } from '@/components/install-command';
import { describePreset, type Palette, type Preset, presetCss, presetOverridesCss } from '@/lib/presets';
export function ExportTheme({ preset, palette }: { preset: Preset; palette: Palette }) {
  const css = presetCss(preset, palette),
    overrides = presetOverridesCss(preset, palette);
  function code(value: string, file: string) {
    return (
      <div className="min-w-0 overflow-hidden rounded-lg border border-border">
        <div className="flex items-center justify-between border-b border-border px-3 py-1">
          <span className="font-mono text-xs">{file}</span>
          <CopyAction key={value} value={value} label={`Copy ${file}`} />
        </div>
        <pre
          // biome-ignore lint/a11y/noNoninteractiveTabindex: The scrollable code needs keyboard focus.
          tabIndex={0}
          className="max-h-40 overflow-auto bg-muted p-3 font-mono text-xs focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          {value.split(/(--[\w-]+)(?=:)/g).map((part, i) =>
            i % 2 ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: Tokens are static fragments of a regenerated stylesheet.
              <span key={part + i} className="text-primary">
                {part}
              </span>
            ) : (
              part
            ),
          )}
        </pre>
      </div>
    );
  }
  return (
    <section id="theme-export" className="min-w-0 scroll-mt-20 rounded-xl border border-border bg-card p-4">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-1">
        <h2 className="flex items-center gap-2 text-sm font-semibold">
          <Braces size={16} />
          Export theme
        </h2>
        <p className="text-xs text-muted-foreground">{describePreset(preset, palette)}</p>
      </div>
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="grid gap-2">
          <h3 className="text-xs font-medium">Install palette</h3>
          <InstallCommand command={`shadcn@latest add @dhatu/${palette.name}`} terminal />
          {overrides && code(overrides, 'Theme overrides')}
        </div>
        {code(css, 'globals.css')}
      </div>
    </section>
  );
}

import { Braces, Download } from 'lucide-react';
import { CopyAction } from '@/components/copy-action';
import { InstallCommand } from '@/components/install-command';
import { designMarkdown } from '@/lib/design-export';
import { describePreset, type Palette, type Preset, presetCss, presetOverridesCss } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { buttonVariants } from '@/registry/dhatu/ui/button';
export function ExportTheme({ preset, palette }: { preset: Preset; palette: Palette }) {
  const css = presetCss(preset, palette),
    overrides = presetOverridesCss(preset, palette);
  const markdown = designMarkdown(preset, palette);
  function code(value: string, file: string) {
    return (
      <div className="min-w-0 overflow-hidden rounded-lg border border-border">
        <div className="flex items-center justify-between border-b border-border px-3 py-1">
          <span className={cn(typography.caption, 'font-mono')}>{file}</span>
          <CopyAction key={value} value={value} label={`Copy ${file}`} />
        </div>
        <pre
          // biome-ignore lint/a11y/noNoninteractiveTabindex: The scrollable code needs keyboard focus.
          tabIndex={0}
          className={cn(
            typography.caption,
            'max-h-40 overflow-auto bg-muted p-3 font-mono focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring',
          )}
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
    <section
      id="theme-export"
      className="min-w-0 scroll-mt-20 rounded-xl border border-border bg-card p-4 max-sm:border-0 max-sm:p-0"
    >
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-1">
        <h2 className={cn(typography.label, 'flex items-center gap-2 font-semibold')}>
          <Braces size={16} />
          Export theme
        </h2>
        <p className={cn(typography.caption, 'text-muted-foreground')}>{describePreset(preset, palette)}</p>
      </div>
      <div className="grid grid-cols-1 items-start gap-4">
        <div className="grid min-w-0 gap-2">
          <h3 className={typography.label}>Install palette</h3>
          <InstallCommand
            command={`shadcn@latest add @dhatu/${palette.name}`}
            className="[&_code]:whitespace-pre-wrap [&_code]:wrap-anywhere [&_fieldset_button]:px-2"
            terminal
          />
          {overrides && code(overrides, 'Theme overrides')}
        </div>
        {code(css, 'globals.css')}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
        <div className="me-auto">
          <h3 className={typography.label}>DESIGN.md</h3>
          <p className={cn(typography.caption, 'text-muted-foreground')}>
            Theme tokens and setup notes for coding agents.
          </p>
        </div>
        <CopyAction value={markdown} label="Copy DESIGN.md" />
        <a
          download="DESIGN.md"
          data-astro-reload
          href={`data:text/markdown;charset=utf-8,${encodeURIComponent(markdown)}`}
          className={buttonVariants({ size: 'sm', variant: 'outline', intent: 'neutral' })}
        >
          <Download />
          Download
        </a>
      </div>
    </section>
  );
}

import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import type { CSSProperties } from 'react';
import { PreviewStage } from '@/components/preview-stage';
import { readExampleSource } from '@/lib/examples';
import { DEFAULT_PRESET, findPalette, palettesFromRegistry } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { type ExampleName, examples } from '@/registry/dhatu/examples';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import registry from '../../registry.json';

const palette = findPalette(palettesFromRegistry(registry.items), DEFAULT_PRESET.theme);
function vars(values: Record<string, string>): CSSProperties {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [`--${key}`, value])) as CSSProperties;
}

export async function ComponentPreview({
  name,
  className,
  hint,
}: {
  name: ExampleName;
  className?: string;
  /** What to do in the example and what should happen. Shown under the preview and in the Markdown served to agents. */
  hint?: string;
}) {
  const Example = examples[name];
  const code = await readExampleSource(name);

  const stage = (
    <PreviewStage
      code={code}
      className={className}
      light={vars(palette.light)}
      dark={vars({ ...palette.light, ...palette.dark })}
      highlightedCode={
        <ServerCodeBlock
          lang="tsx"
          code={code}
          codeblock={{ allowCopy: false, title: `${name}.tsx`, className: 'm-0 rounded-t-none border-0 shadow-none' }}
        />
      }
    >
      <Example />
    </PreviewStage>
  );
  if (!hint) return stage;

  return (
    <figure className="not-prose my-6 *:data-[slot=tabs]:my-0">
      {stage}
      <figcaption className={cn(typeScale.bodySmall, 'mt-2 text-muted-foreground')}>
        <span className="font-medium text-foreground">Try it.</span> {hint}
      </figcaption>
    </figure>
  );
}

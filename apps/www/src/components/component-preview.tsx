import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import type { CSSProperties } from 'react';
import { PreviewStage } from '@/components/preview-stage';
import { readExampleSource } from '@/lib/examples';
import { findPalette, palettesFromRegistry } from '@/lib/presets';
import { type ExampleName, examples } from '@/registry/dhatu/examples';
import registry from '../../registry.json';

const palette = findPalette(palettesFromRegistry(registry.items), 'indigo');
function vars(values: Record<string, string>): CSSProperties {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [`--${key}`, value])) as CSSProperties;
}

export async function ComponentPreview({ name, className }: { name: ExampleName; className?: string }) {
  const Example = examples[name];
  const code = await readExampleSource(name);

  return (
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
}

'use client';

import { CodeBlock, Pre } from 'fumadocs-ui/components/codeblock';
import { type ComponentType, type LazyExoticComponent, lazy, Suspense } from 'react';
import { useDocsContent } from '@/components/docs-content';
import { PreviewStage } from '@/components/preview-stage';
import { cn } from '@/lib/utils';
import type { ExampleName } from '@/registry/dhatu/examples';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// One lazy chunk per example, so a page loads only the examples it shows. Importing the `examples` map from
// `registry/dhatu/examples` here would bundle every example into every docs page.
const modules = import.meta.glob<{ default: ComponentType }>('/registry/dhatu/examples/*.tsx');
const loaded = new Map<string, LazyExoticComponent<ComponentType>>();

function exampleComponent(name: string) {
  let component = loaded.get(name);
  if (!component) {
    const load = modules[`/registry/dhatu/examples/${name}.tsx`];
    if (!load) throw new Error(`No example named "${name}" in registry/dhatu/examples.`);
    component = lazy(load);
    loaded.set(name, component);
  }
  return component;
}

function styleObject(style: string | undefined) {
  if (!style) return undefined;
  const out: Record<string, string> = {};
  for (const declaration of style.split(';')) {
    const at = declaration.indexOf(':');
    if (at <= 0) continue;
    const property = declaration.slice(0, at).trim();
    const key = property.startsWith('--')
      ? property
      : property.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    out[key] = declaration.slice(at + 1).trim();
  }
  return out;
}

export function ComponentPreview({
  name,
  className,
  hint,
}: {
  name: ExampleName;
  className?: string;
  /** What to do in the example and what should happen. Shown under the preview and in the Markdown served to agents. */
  hint?: string;
}) {
  const preview = useDocsContent().previews[name];
  if (!preview) throw new Error(`No preview data for "${name}" on this page.`);
  const Example = exampleComponent(name);

  const stage = (
    <PreviewStage
      code={preview.code}
      className={className}
      highlightedCode={
        <CodeBlock
          allowCopy={false}
          tabIndex={preview.pre.tabIndex}
          style={styleObject(preview.pre.style)}
          className={cn(
            'my-0',
            preview.pre.className,
            'm-0 rounded-(--shell-radius-inner) border-0 bg-background shadow-none',
          )}
        >
          <Pre>
            {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki output for repository source, highlighted at build time. */}
            <code dangerouslySetInnerHTML={{ __html: preview.html }} />
          </Pre>
        </CodeBlock>
      }
    >
      <Suspense fallback={null}>
        <Example />
      </Suspense>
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

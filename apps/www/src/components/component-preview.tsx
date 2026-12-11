import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { PreviewStage } from '@/components/preview-stage';
import { readExampleSource } from '@/lib/examples';
import { cn } from '@/lib/utils';
import { type ExampleName, examples } from '@/registry/dhatu/examples';
import { typeScale } from '@/registry/dhatu/lib/foundations';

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
      highlightedCode={
        <ServerCodeBlock
          lang="tsx"
          code={code}
          codeblock={{
            allowCopy: false,
            className: 'm-0 rounded-(--shell-radius-inner) border-0 bg-background shadow-none',
          }}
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

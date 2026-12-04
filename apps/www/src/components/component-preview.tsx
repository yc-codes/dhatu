import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { readExampleSource } from '@/lib/examples';
import { cn } from '@/lib/utils';
import { type ExampleName, examples } from '@/registry/dhatu/examples';

export async function ComponentPreview({ name, className }: { name: ExampleName; className?: string }) {
  const Example = examples[name];
  const code = await readExampleSource(name);

  return (
    <Tabs items={['Preview', 'Code']} className="not-prose">
      <Tab value="Preview">
        <div className={cn('flex min-h-40 items-center justify-center bg-background p-8 text-foreground', className)}>
          <Example />
        </div>
      </Tab>
      <Tab value="Code">
        <ServerCodeBlock lang="tsx" code={code} />
      </Tab>
    </Tabs>
  );
}

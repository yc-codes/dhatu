import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { PreviewStage } from '@/components/preview-stage';
import { readExampleSource } from '@/lib/examples';
import { type ExampleName, examples } from '@/registry/dhatu/examples';

export async function ComponentPreview({ name, className }: { name: ExampleName; className?: string }) {
  const Example = examples[name];
  const code = await readExampleSource(name);

  return (
    <Tabs items={['Preview', 'Code']} className="not-prose">
      <Tab value="Preview" className="p-0">
        <PreviewStage code={code} className={className}>
          <Example />
        </PreviewStage>
      </Tab>
      <Tab value="Code">
        <ServerCodeBlock lang="tsx" code={code} />
      </Tab>
    </Tabs>
  );
}

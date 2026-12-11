import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Children, isValidElement, type ReactNode } from 'react';
import { ComponentPreview } from '@/components/component-preview';
import { HashTabs } from '@/components/hash-tabs';
import { TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

interface Example {
  id: string;
  label: ReactNode;
  previews: ReactNode[];
  notes: ReactNode[];
}

/**
 * A page's examples as tabs. It wraps the opening preview and the `##` sections that follow it:
 * each heading becomes a tab, and what the section says is shown under its preview. A link to a
 * heading's anchor selects its tab.
 */
export function Examples({ children }: { children: ReactNode }) {
  const examples: Example[] = [{ id: 'default', label: 'Default', previews: [], notes: [] }];
  for (const child of Children.toArray(children)) {
    const current = examples[examples.length - 1];
    if (isValidElement<{ id?: string; children?: ReactNode }>(child) && child.type === defaultMdxComponents.h2) {
      examples.push({
        id: child.props.id ?? `example-${examples.length}`,
        label: child.props.children,
        previews: [],
        notes: [],
      });
    } else if (isValidElement(child) && child.type === ComponentPreview) current.previews.push(child);
    else if (typeof child !== 'string' || child.trim()) current.notes.push(child);
  }

  const panel = ({ previews, notes }: Example) => (
    <>
      {previews}
      {notes.length > 0 && <div className="shell-example-notes">{notes}</div>}
    </>
  );
  if (examples.length === 1) return panel(examples[0]);

  return (
    <HashTabs ids={examples.map((example) => example.id)} className="my-6 min-w-0 gap-2">
      <TabsList
        variant="pill"
        aria-label="Examples"
        className="not-prose max-w-full overflow-x-auto rounded-(--shell-radius-inner) *:data-[slot=tabs-indicator]:rounded-(--shell-radius-control)"
      >
        {examples.map((example, index) => (
          <TabsTab
            key={example.id}
            value={example.id}
            // The section's anchor, so that a link to it has somewhere to land.
            id={index > 0 ? example.id : undefined}
            className="scroll-mt-24 rounded-(--shell-radius-control)"
          >
            {example.label}
          </TabsTab>
        ))}
      </TabsList>
      {examples.map((example) => (
        <TabsPanel key={example.id} value={example.id} className="rounded-(--shell-radius) *:first:mt-0 *:last:mb-0">
          {panel(example)}
        </TabsPanel>
      ))}
    </HashTabs>
  );
}

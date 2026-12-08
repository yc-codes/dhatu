import { Children, type ReactNode } from 'react';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

const clients = ['Claude Code', 'Cursor', 'Codex'];

export function AgentsClients({ children }: { children: ReactNode }) {
  const panels = Children.toArray(children).filter((child) => typeof child !== 'string');
  return (
    <Tabs defaultValue={clients[0]} className="my-5 gap-0 rounded-xl border border-border bg-card text-card-foreground">
      <TabsList aria-label="MCP client" className="not-prose px-2 pt-2">
        {clients.map((client) => (
          <TabsTab key={client} value={client}>
            {client}
          </TabsTab>
        ))}
      </TabsList>
      {clients.map((client, index) => (
        <TabsPanel key={client} value={client} className="px-4 py-1 sm:px-5">
          {panels[index]}
        </TabsPanel>
      ))}
    </Tabs>
  );
}

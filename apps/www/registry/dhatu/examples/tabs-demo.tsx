import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

export default function TabsDemo() {
  return (
    <Tabs defaultValue="details" className="w-full max-w-md">
      <TabsList>
        <TabsTab value="details">Details</TabsTab>
        <TabsTab value="payments">Payments</TabsTab>
        <TabsTab value="history">History</TabsTab>
      </TabsList>
      <TabsPanel value="details" className={cn(typography.bodySmall, 'text-muted-foreground')}>
        Two guests, three nights, arriving on Friday.
      </TabsPanel>
      <TabsPanel value="payments" className={cn(typography.bodySmall, 'text-muted-foreground')}>
        Paid in full by card on 2 March.
      </TabsPanel>
      <TabsPanel value="history" className={cn(typography.bodySmall, 'text-muted-foreground')}>
        Created by Asha, then moved by one day.
      </TabsPanel>
    </Tabs>
  );
}

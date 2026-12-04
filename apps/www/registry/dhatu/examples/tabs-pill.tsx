import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

export default function TabsPill() {
  return (
    <Tabs defaultValue="week" className="items-center">
      <TabsList variant="pill">
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
        <TabsTab value="month">Month</TabsTab>
      </TabsList>
      <TabsPanel value="day" className="text-sm text-muted-foreground">
        4 bookings today.
      </TabsPanel>
      <TabsPanel value="week" className="text-sm text-muted-foreground">
        23 bookings this week.
      </TabsPanel>
      <TabsPanel value="month" className="text-sm text-muted-foreground">
        96 bookings this month.
      </TabsPanel>
    </Tabs>
  );
}

import { Bell, CreditCard, User } from 'lucide-react';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

export default function TabsVertical() {
  return (
    <Tabs defaultValue="profile" orientation="vertical" className="w-full max-w-md gap-6">
      <TabsList>
        <TabsTab value="profile">
          <User />
          Profile
        </TabsTab>
        <TabsTab value="billing">
          <CreditCard />
          Billing
        </TabsTab>
        <TabsTab value="notifications" disabled>
          <Bell />
          Notifications
        </TabsTab>
      </TabsList>
      <TabsPanel value="profile" className="text-sm text-muted-foreground">
        Your name, photo and contact details.
      </TabsPanel>
      <TabsPanel value="billing" className="text-sm text-muted-foreground">
        Your plan, invoices and payment method.
      </TabsPanel>
      <TabsPanel value="notifications" className="text-sm text-muted-foreground">
        What we email you about.
      </TabsPanel>
    </Tabs>
  );
}

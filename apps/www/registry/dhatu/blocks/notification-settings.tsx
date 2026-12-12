import { Mail, MessageCircle, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Card } from '@/registry/dhatu/ui/card';
import { Switch } from '@/registry/dhatu/ui/switch';

export default function NotificationSettings() {
  return (
    <Card data-slot="notification-settings" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <h2 className={cn(typography.body, 'font-semibold')}>Notifications</h2>
      {(
        [
          [Mail, 'Weekly digest'],
          [MessageCircle, 'New comments'],
          [Share2, 'Shared files'],
        ] as const
      ).map(([Icon, title], i) => (
        <label key={title} className="flex items-center gap-3">
          <Icon className="size-4 text-muted-foreground" />
          {title}
          <Switch className="ms-auto" defaultChecked={i !== 1} />
        </label>
      ))}
    </Card>
  );
}

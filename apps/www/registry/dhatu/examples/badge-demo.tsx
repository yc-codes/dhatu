import { Badge } from '@/registry/dhatu/ui/badge';

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Draft</Badge>
      <Badge intent="success">Confirmed</Badge>
      <Badge intent="warning">Pending</Badge>
      <Badge intent="destructive">Cancelled</Badge>
    </div>
  );
}

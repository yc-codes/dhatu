import { CircleCheck, Clock } from 'lucide-react';
import { Badge } from '@/registry/dhatu/ui/badge';

export default function BadgeIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge intent="success">
        <CircleCheck />
        Paid
      </Badge>
      <Badge intent="warning">
        <Clock />
        Awaiting payment
      </Badge>
      <Badge variant="solid" intent="primary" className="tabular-nums">
        12
      </Badge>
    </div>
  );
}

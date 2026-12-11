import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';

export default function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <Plus data-icon="inline-start" />
        New booking
      </Button>
      <Button variant="outline" intent="neutral">
        Continue
        <ArrowRight data-icon="inline-end" />
      </Button>
      <Button variant="soft" intent="destructive">
        <Trash2 data-icon="inline-start" />
        Delete
      </Button>
    </div>
  );
}

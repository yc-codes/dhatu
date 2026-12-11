import { CalendarX, Plus } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/registry/dhatu/ui/empty-state';

export default function EmptyStateDemo() {
  return (
    <EmptyState className="w-full max-w-md">
      <EmptyStateIcon>
        <CalendarX />
      </EmptyStateIcon>
      <EmptyStateTitle>No appointments on this day</EmptyStateTitle>
      <EmptyStateDescription>Pick another date, or add the first appointment for Thursday.</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm">
          <Plus data-icon="inline-start" />
          New appointment
        </Button>
        <Button size="sm" variant="outline" intent="neutral">
          Clear filters
        </Button>
      </EmptyStateActions>
    </EmptyState>
  );
}

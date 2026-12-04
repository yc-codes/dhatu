import { Users } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/registry/dhatu/ui/empty-state';

export default function EmptyStateSizes() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <EmptyState size="sm">
        <EmptyStateIcon>
          <Users />
        </EmptyStateIcon>
        <EmptyStateTitle>No team members</EmptyStateTitle>
        <EmptyStateDescription>Small, for a card or a table body.</EmptyStateDescription>
      </EmptyState>
      <EmptyState size="md">
        <EmptyStateIcon>
          <Users />
        </EmptyStateIcon>
        <EmptyStateTitle>No team members</EmptyStateTitle>
        <EmptyStateDescription>Medium, for a section of a page.</EmptyStateDescription>
      </EmptyState>
      <EmptyState size="lg">
        <EmptyStateIcon>
          <Users />
        </EmptyStateIcon>
        <EmptyStateTitle>No team members</EmptyStateTitle>
        <EmptyStateDescription>Large, when the empty state is the whole page.</EmptyStateDescription>
        <EmptyStateActions>
          <Button>Invite a colleague</Button>
        </EmptyStateActions>
      </EmptyState>
    </div>
  );
}

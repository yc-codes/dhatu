import { EmptyState, EmptyStateDescription, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';

export default function Demo() {
  return (
    <EmptyState>
      <EmptyStateTitle>No appointments found</EmptyStateTitle>
      <EmptyStateDescription>Try another date or clear the service filter.</EmptyStateDescription>
    </EmptyState>
  );
}

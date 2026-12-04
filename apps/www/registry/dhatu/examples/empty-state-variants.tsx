import { FileText, Inbox, Search } from 'lucide-react';
import { EmptyState, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';

export default function EmptyStateVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <EmptyState variant="outline">
        <EmptyStateIcon>
          <Inbox />
        </EmptyStateIcon>
        <EmptyStateTitle>Outline</EmptyStateTitle>
        <EmptyStateDescription>No messages from patients yet.</EmptyStateDescription>
      </EmptyState>
      <EmptyState variant="soft">
        <EmptyStateIcon>
          <FileText />
        </EmptyStateIcon>
        <EmptyStateTitle>Soft</EmptyStateTitle>
        <EmptyStateDescription>No invoices were issued this month.</EmptyStateDescription>
      </EmptyState>
      <EmptyState variant="ghost">
        <EmptyStateIcon>
          <Search />
        </EmptyStateIcon>
        <EmptyStateTitle>Ghost</EmptyStateTitle>
        <EmptyStateDescription>No results for "physiotherapy".</EmptyStateDescription>
      </EmptyState>
    </div>
  );
}

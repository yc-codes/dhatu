import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

export function AgentsReference({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        'my-5 divide-y divide-border rounded-xl border border-border bg-card text-card-foreground',
        '[&_details]:px-4 [&_details[open]]:pb-1 sm:[&_details]:px-5',
        '[&_summary]:cursor-pointer [&_summary]:rounded-sm [&_summary]:py-3 [&_summary]:font-medium',
        '[&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-ring [&_summary::marker]:text-primary',
        '[&_summary_code]:whitespace-normal [&_summary_code]:break-all',
        typeScale.bodySmall,
      )}
    >
      {children}
    </div>
  );
}

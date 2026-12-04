import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Sidebar({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav
      data-slot="sidebar"
      {...props}
      className={cn(
        'grid content-start gap-4 rounded-lg border border-sidebar-border bg-sidebar p-3 text-sidebar-foreground',
        className,
      )}
    />
  );
}

function SidebarGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="sidebar-group" {...props} className={cn('grid gap-1', className)} />;
}

function SidebarLabel({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="sidebar-label"
      {...props}
      className={cn('px-2 text-xs font-semibold text-muted-foreground', className)}
    />
  );
}

function SidebarLink({ className, ...props }: ComponentProps<'a'>) {
  return (
    <a
      data-slot="sidebar-link"
      {...props}
      className={cn(
        'rounded-md px-2 py-2 text-sm hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

export { Sidebar, SidebarGroup, SidebarLabel, SidebarLink };

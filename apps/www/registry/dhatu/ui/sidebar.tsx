import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the text size, which links inherit, and the link padding through two variables.
// `ghost` drops the padding along with the panel, so the links line up with the column it sits in.
const sidebarVariants = cva('flex flex-col gap-4 text-sidebar-foreground', {
  variants: {
    variant: {
      outline: 'rounded-lg border border-sidebar-border bg-sidebar p-3 shadow-xs',
      ghost: '',
    },
    size: {
      sm: ['[--sidebar-link-px:--spacing(2)] [--sidebar-link-py:--spacing(1.5)]', typeScale.caption],
      md: ['[--sidebar-link-px:--spacing(2.5)] [--sidebar-link-py:--spacing(2)]', typeScale.label],
    },
  },
  defaultVariants: {
    variant: 'outline',
    size: 'md',
  },
});

type SidebarProps = ComponentProps<'nav'> & VariantProps<typeof sidebarVariants>;

function Sidebar({ className, variant, size, ...props }: SidebarProps) {
  return <nav data-slot="sidebar" {...props} className={cn(sidebarVariants({ variant, size }), className)} />;
}

type SidebarHeaderProps = ComponentProps<'div'>;

function SidebarHeader({ className, ...props }: SidebarHeaderProps) {
  return (
    <div
      data-slot="sidebar-header"
      {...props}
      className={cn(
        'flex items-center gap-2 px-(--sidebar-link-px) font-semibold',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        className,
      )}
    />
  );
}

type SidebarGroupProps = ComponentProps<'div'>;

function SidebarGroup({ className, ...props }: SidebarGroupProps) {
  return <div data-slot="sidebar-group" {...props} className={cn('grid gap-0.5', className)} />;
}

type SidebarLabelProps = ComponentProps<'div'>;

function SidebarLabel({ className, ...props }: SidebarLabelProps) {
  return (
    <div
      data-slot="sidebar-label"
      {...props}
      className={cn(typeScale.caption, 'mb-1 px-(--sidebar-link-px) font-semibold text-muted-foreground', className)}
    />
  );
}

type SidebarLinkProps = ComponentProps<'a'>;

function SidebarLink({ className, ...props }: SidebarLinkProps) {
  return (
    <a
      data-slot="sidebar-link"
      {...props}
      className={cn(
        'relative flex items-center gap-2 rounded-md px-(--sidebar-link-px) py-(--sidebar-link-py)',
        'transition-[color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        'aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type SidebarBadgeProps = ComponentProps<'span'>;

// Sits at the end of a SidebarLink. It paints its own surface, so it reads the same whether the
// link behind it is idle, hovered or current.
function SidebarBadge({ className, ...props }: SidebarBadgeProps) {
  return (
    <span
      data-slot="sidebar-badge"
      {...props}
      className={cn(
        typeScale.caption,
        'ms-auto inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full border border-sidebar-border bg-sidebar px-1.5',
        'font-medium text-sidebar-foreground tabular-nums',
        className,
      )}
    />
  );
}

type SidebarSeparatorProps = ComponentProps<'hr'>;

function SidebarSeparator({ className, ...props }: SidebarSeparatorProps) {
  return (
    <hr data-slot="sidebar-separator" {...props} className={cn('border-0 border-t border-sidebar-border', className)} />
  );
}

type SidebarFooterProps = ComponentProps<'div'>;

function SidebarFooter({ className, ...props }: SidebarFooterProps) {
  return (
    <div
      data-slot="sidebar-footer"
      {...props}
      className={cn('mt-auto grid gap-0.5 border-t border-sidebar-border pt-3', className)}
    />
  );
}

export {
  Sidebar,
  SidebarBadge,
  type SidebarBadgeProps,
  SidebarFooter,
  type SidebarFooterProps,
  SidebarGroup,
  type SidebarGroupProps,
  SidebarHeader,
  type SidebarHeaderProps,
  SidebarLabel,
  type SidebarLabelProps,
  SidebarLink,
  type SidebarLinkProps,
  type SidebarProps,
  SidebarSeparator,
  type SidebarSeparatorProps,
  sidebarVariants,
};

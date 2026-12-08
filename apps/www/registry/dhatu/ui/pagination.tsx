import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Both axes are set on the nav and read by the links through local variables: `size` gives the
// link its minimum box and padding, and `variant` gives the current page its three colours.
const paginationVariants = cva('flex flex-wrap items-center gap-1', {
  variants: {
    variant: {
      solid:
        '[--pagination-current-bg:var(--primary)] [--pagination-current-border:transparent] [--pagination-current-fg:var(--primary-foreground)]',
      soft: '[--pagination-current-bg:color-mix(in_oklab,var(--primary)_10%,transparent)] [--pagination-current-border:transparent] [--pagination-current-fg:var(--primary)]',
      outline:
        '[--pagination-current-bg:transparent] [--pagination-current-border:var(--primary)] [--pagination-current-fg:var(--primary)]',
    },
    size: {
      sm: ['[--pagination-px:--spacing(1.5)] [--pagination-size:--spacing(8)]', typeScale.label],
      md: ['[--pagination-px:--spacing(2)] [--pagination-size:--spacing(9)]', typeScale.label],
      lg: ['[--pagination-px:--spacing(3)] [--pagination-size:--spacing(11)]', typeScale.body],
    },
  },
  defaultVariants: {
    variant: 'solid',
    size: 'md',
  },
});

type PaginationProps = ComponentProps<'nav'> & VariantProps<typeof paginationVariants>;

function Pagination({ className, variant, size, ...props }: PaginationProps) {
  return (
    <nav
      data-slot="pagination"
      aria-label="Pagination"
      {...props}
      className={cn(paginationVariants({ variant, size }), className)}
    />
  );
}

type PaginationListProps = ComponentProps<'ul'>;

function PaginationList({ className, ...props }: PaginationListProps) {
  return <ul data-slot="pagination-list" {...props} className={cn('flex flex-wrap items-center gap-1', className)} />;
}

type PaginationItemProps = ComponentProps<'li'>;

function PaginationItem({ className, ...props }: PaginationItemProps) {
  return <li data-slot="pagination-item" {...props} className={cn('inline-flex', className)} />;
}

type PaginationLinkProps = ComponentProps<'a'>;

function PaginationLink({ className, ...props }: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      {...props}
      className={cn(
        'inline-flex min-h-(--pagination-size) min-w-(--pagination-size) items-center justify-center gap-1 rounded-md border border-transparent px-(--pagination-px) tabular-nums',
        'transition-[color,background-color,border-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
        'hover:not-aria-[current=page]:bg-muted',
        'aria-[current=page]:border-(--pagination-current-border) aria-[current=page]:bg-(--pagination-current-bg) aria-[current=page]:font-medium aria-[current=page]:text-(--pagination-current-fg)',
        // A link without a destination (the first page has no previous page) is marked, not removed.
        'aria-disabled:pointer-events-none aria-disabled:opacity-50',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
    />
  );
}

type PaginationPreviousProps = ComponentProps<'a'>;

function PaginationPrevious({ className, children, ...props }: PaginationPreviousProps) {
  return (
    <PaginationLink
      data-slot="pagination-previous"
      rel="prev"
      {...props}
      className={cn('pe-[calc(var(--pagination-px)+--spacing(1.5))]', className)}
    >
      <svg
        aria-hidden="true"
        className="rtl:rotate-180"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m10 4-4 4 4 4" />
      </svg>
      {children ?? 'Previous'}
    </PaginationLink>
  );
}

type PaginationNextProps = ComponentProps<'a'>;

function PaginationNext({ className, children, ...props }: PaginationNextProps) {
  return (
    <PaginationLink
      data-slot="pagination-next"
      rel="next"
      {...props}
      className={cn('ps-[calc(var(--pagination-px)+--spacing(1.5))]', className)}
    >
      {children ?? 'Next'}
      <svg
        aria-hidden="true"
        className="rtl:rotate-180"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 4 4 4-4 4" />
      </svg>
    </PaginationLink>
  );
}

type PaginationEllipsisProps = ComponentProps<'span'>;

// Stands in for the pages that are not listed. Children replace the visually hidden label.
function PaginationEllipsis({ className, children, ...props }: PaginationEllipsisProps) {
  return (
    <span
      data-slot="pagination-ellipsis"
      {...props}
      className={cn(
        'inline-flex min-h-(--pagination-size) min-w-(--pagination-size) items-center justify-center text-muted-foreground',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="size-4 shrink-0"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M3 8h.01M8 8h.01M13 8h.01" />
      </svg>
      <span className="sr-only">{children ?? 'More pages'}</span>
    </span>
  );
}

export {
  Pagination,
  PaginationEllipsis,
  type PaginationEllipsisProps,
  PaginationItem,
  type PaginationItemProps,
  PaginationLink,
  type PaginationLinkProps,
  PaginationList,
  type PaginationListProps,
  PaginationNext,
  type PaginationNextProps,
  PaginationPrevious,
  type PaginationPreviousProps,
  type PaginationProps,
  paginationVariants,
};

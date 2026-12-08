import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the text size, which every part inherits, and the gap that the list and items read.
const breadcrumbVariants = cva('', {
  variants: {
    size: {
      sm: ['[--breadcrumb-gap:--spacing(1.5)]', typeScale.caption],
      md: ['[--breadcrumb-gap:--spacing(2)]', typeScale.label],
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type BreadcrumbProps = ComponentProps<'nav'> & VariantProps<typeof breadcrumbVariants>;

function Breadcrumb({ className, size, ...props }: BreadcrumbProps) {
  return (
    <nav
      data-slot="breadcrumb"
      aria-label="Breadcrumb"
      {...props}
      className={cn(breadcrumbVariants({ size }), className)}
    />
  );
}

type BreadcrumbListProps = ComponentProps<'ol'>;

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return (
    <ol
      data-slot="breadcrumb-list"
      {...props}
      className={cn('flex flex-wrap items-center gap-(--breadcrumb-gap)', className)}
    />
  );
}

type BreadcrumbItemProps = ComponentProps<'li'>;

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return (
    <li
      data-slot="breadcrumb-item"
      {...props}
      className={cn('inline-flex items-center gap-(--breadcrumb-gap)', className)}
    />
  );
}

type BreadcrumbLinkProps = ComponentProps<'a'>;

function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return (
    <a
      data-slot="breadcrumb-link"
      {...props}
      className={cn(
        'rounded-sm text-muted-foreground underline underline-offset-4 transition-[color] duration-(--dhatu-duration) ease-out hover:text-foreground motion-reduce:transition-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type BreadcrumbCurrentProps = ComponentProps<'span'>;

function BreadcrumbCurrent({ className, ...props }: BreadcrumbCurrentProps) {
  return (
    <span data-slot="breadcrumb-current" aria-current="page" {...props} className={cn('font-medium', className)} />
  );
}

type BreadcrumbSeparatorProps = ComponentProps<'li'>;

// A list item of its own, hidden from assistive technology: the list order already says what
// follows what. Children replace the chevron.
function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <li
      data-slot="breadcrumb-separator"
      aria-hidden="true"
      {...props}
      className={cn(
        "inline-flex items-center text-muted-foreground select-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1em]",
        className,
      )}
    >
      {children ?? (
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
      )}
    </li>
  );
}

type BreadcrumbEllipsisProps = ComponentProps<'span'>;

// Stands in for levels that are not shown. Children replace the visually hidden label, which also
// names a button or menu trigger that wraps the ellipsis.
function BreadcrumbEllipsis({ className, children, ...props }: BreadcrumbEllipsisProps) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      {...props}
      className={cn('inline-flex items-center justify-center text-muted-foreground', className)}
    >
      <svg
        aria-hidden="true"
        className="size-[1.25em] shrink-0"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M3 8h.01M8 8h.01M13 8h.01" />
      </svg>
      <span className="sr-only">{children ?? 'More'}</span>
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbCurrent,
  type BreadcrumbCurrentProps,
  BreadcrumbEllipsis,
  type BreadcrumbEllipsisProps,
  BreadcrumbItem,
  type BreadcrumbItemProps,
  BreadcrumbLink,
  type BreadcrumbLinkProps,
  BreadcrumbList,
  type BreadcrumbListProps,
  type BreadcrumbProps,
  BreadcrumbSeparator,
  type BreadcrumbSeparatorProps,
  breadcrumbVariants,
};

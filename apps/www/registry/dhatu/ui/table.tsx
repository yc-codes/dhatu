import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// `size` sets the cell padding through two variables that TableHead and TableCell read.
// `variant` cannot be a variable (it changes which elements carry a border), so the table exposes
// `data-variant` and the body and cells style themselves from it.
const tableVariants = cva(['group/table w-full border-collapse text-start', typeScale.bodySmall], {
  variants: {
    size: {
      sm: '[--table-cell-px:--spacing(2)] [--table-cell-py:--spacing(1)]',
      md: '[--table-cell-px:--spacing(3)] [--table-cell-py:--spacing(2)]',
      lg: '[--table-cell-px:--spacing(4)] [--table-cell-py:--spacing(3)]',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type TableProps = ComponentProps<'table'> &
  VariantProps<typeof tableVariants> & {
    /** How rows are separated: dividers between rows, alternating row fills, or a border around every cell. */
    variant?: 'lines' | 'striped' | 'grid';
  };

function Table({ className, size, variant = 'lines', ...props }: TableProps) {
  return (
    <table data-slot="table" data-variant={variant} {...props} className={cn(tableVariants({ size }), className)} />
  );
}

// A wide table needs a scroll container that keyboard users can reach, and a focusable region needs
// a name. A named <section> is a `region` landmark; the type asks for `aria-label` or
// `aria-labelledby` so that the name cannot be forgotten.
type TableContainerProps = ComponentProps<'section'> & ({ 'aria-label': string } | { 'aria-labelledby': string });

function TableContainer({ className, ...props }: TableContainerProps) {
  return (
    <section
      data-slot="table-container"
      // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable so that it can be scrolled with the keyboard.
      tabIndex={0}
      {...props}
      className={cn(
        'relative w-full overflow-x-auto rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    />
  );
}

type TableCaptionProps = ComponentProps<'caption'>;

function TableCaption({ className, ...props }: TableCaptionProps) {
  return <caption data-slot="table-caption" {...props} className={cn('pb-3 text-start font-medium', className)} />;
}

type TableHeaderProps = ComponentProps<'thead'>;

function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      {...props}
      className={cn('border-b border-border bg-muted text-muted-foreground', className)}
    />
  );
}

type TableBodyProps = ComponentProps<'tbody'>;

function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      {...props}
      className={cn(
        'group-data-[variant=lines]/table:divide-y divide-border group-data-[variant=striped]/table:*:even:bg-muted/50',
        className,
      )}
    />
  );
}

type TableFooterProps = ComponentProps<'tfoot'>;

function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      {...props}
      className={cn('border-t border-border bg-muted font-medium', className)}
    />
  );
}

type TableRowProps = ComponentProps<'tr'>;

function TableRow({ className, ...props }: TableRowProps) {
  return <tr data-slot="table-row" {...props} className={cn('align-middle', className)} />;
}

type TableHeadProps = ComponentProps<'th'>;

function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      {...props}
      className={cn(
        'px-(--table-cell-px) py-(--table-cell-py) text-start font-medium group-data-[variant=grid]/table:border border-border',
        className,
      )}
    />
  );
}

type TableCellProps = ComponentProps<'td'>;

function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      {...props}
      className={cn(
        'px-(--table-cell-px) py-(--table-cell-py) tabular-nums group-data-[variant=grid]/table:border border-border',
        className,
      )}
    />
  );
}

export {
  Table,
  TableBody,
  type TableBodyProps,
  TableCaption,
  type TableCaptionProps,
  TableCell,
  type TableCellProps,
  TableContainer,
  type TableContainerProps,
  TableFooter,
  type TableFooterProps,
  TableHead,
  TableHeader,
  type TableHeaderProps,
  type TableHeadProps,
  type TableProps,
  TableRow,
  type TableRowProps,
  tableVariants,
};

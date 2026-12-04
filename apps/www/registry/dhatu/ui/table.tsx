import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

function Table({ className, ...props }: ComponentProps<'table'>) {
  return <table data-slot="table" {...props} className={cn('w-full border-collapse text-start text-sm', className)} />;
}

function TableCaption({ className, ...props }: ComponentProps<'caption'>) {
  return <caption data-slot="table-caption" {...props} className={cn('pb-3 text-start font-medium', className)} />;
}

function TableHeader({ className, ...props }: ComponentProps<'thead'>) {
  return (
    <thead data-slot="table-header" {...props} className={cn('border-b bg-muted text-muted-foreground', className)} />
  );
}

function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody data-slot="table-body" {...props} className={cn('divide-y', className)} />;
}

function TableRow({ className, ...props }: ComponentProps<'tr'>) {
  return <tr data-slot="table-row" {...props} className={cn('align-middle', className)} />;
}

function TableHead({ className, ...props }: ComponentProps<'th'>) {
  return <th data-slot="table-head" {...props} className={cn('px-3 py-2 text-start font-medium', className)} />;
}

function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return <td data-slot="table-cell" {...props} className={cn('px-3 py-2 tabular-nums', className)} />;
}

export { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow };

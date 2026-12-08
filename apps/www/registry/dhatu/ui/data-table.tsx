'use client';

import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Inbox,
  Search,
  SearchX,
} from 'lucide-react';
import { type Key, type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { EmptyState, EmptyStateActions, EmptyStateIcon, EmptyStateTitle } from '@/registry/dhatu/ui/empty-state';
import { Input } from '@/registry/dhatu/ui/input';
import {
  Select,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectList,
  SelectPopup,
  type SelectPopupProps,
  SelectTrigger,
  SelectValue,
} from '@/registry/dhatu/ui/select';
import { Skeleton } from '@/registry/dhatu/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

export interface DataTableColumn<T> {
  id: string;
  header: string;
  align?: 'start' | 'end';
  cell: (row: T) => ReactNode;
  compare?: (left: T, right: T) => number;
}

export interface DataTableProps<T> {
  label: string;
  rows: readonly T[];
  columns: readonly DataTableColumn<T>[];
  rowKey: (row: T) => Key;
  searchText: (row: T) => string;
  filter?: {
    label: string;
    allLabel: string;
    values: readonly string[];
    valueOf: (row: T) => string;
    formatValue?: (value: string) => string;
    portalContainer?: SelectPopupProps['portalContainer'];
  };
  pageSize?: number;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  emptyMessage?: string;
  className?: string;
}

export function DataTable<T>({
  label,
  rows,
  columns,
  rowKey,
  searchText,
  filter,
  pageSize = 10,
  loading,
  error,
  onRetry,
  emptyMessage = 'No records yet.',
  className,
}: DataTableProps<T>) {
  const [query, setQuery] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [page, setPage] = useState(0);
  const [sort, setSort] = useState<{ id: string; descending: boolean } | null>(null);
  const needle = query.trim().toLowerCase();
  const activeValue = filter ? filterValue : '';
  const matches = rows.filter(
    (row) => (!activeValue || filter?.valueOf(row) === activeValue) && searchText(row).toLowerCase().includes(needle),
  );
  const compare = columns.find((column) => column.id === sort?.id)?.compare;
  if (compare) matches.sort((a, b) => (sort?.descending ? compare(b, a) : compare(a, b)));
  const limit = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 10;
  const pageCount = Math.max(1, Math.ceil(matches.length / limit));
  const current = Math.min(page, pageCount - 1);
  const start = current * limit;
  // Keep a selected filter available when an edit removes the last matching row.
  const values = filter?.values ?? [];
  const visibleValues = activeValue && !values.includes(activeValue) ? [...values, activeValue] : values;
  const options = filter
    ? [
        { value: '', label: filter.allLabel },
        ...visibleValues.map((value) => ({ value, label: filter.formatValue?.(value) ?? value })),
      ]
    : [];
  const noMatches = rows.length > 0 && matches.length === 0;
  const message = loading ? 'Loading records…' : error || (noMatches ? 'No matching records.' : emptyMessage);

  const StatusIcon = error ? CircleAlert : noMatches ? SearchX : Inbox;
  return (
    <div data-slot="data-table" className={cn('grid min-w-0 gap-3', className)}>
      <div data-slot="data-table-filters" className="flex flex-wrap gap-2">
        <div className="relative min-w-36 flex-1">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute inset-s-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label={`Search ${label}`}
            placeholder={`Search ${label.toLowerCase()}…`}
            className="ps-9"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
          />
        </div>
        {filter && (
          <Select
            items={options}
            value={activeValue}
            onValueChange={(value) => {
              setFilterValue(value ?? '');
              setPage(0);
            }}
          >
            <SelectTrigger aria-label={filter.label}>
              <SelectValue />
              <SelectIcon />
            </SelectTrigger>
            <SelectPopup portalContainer={filter.portalContainer}>
              <SelectList>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <SelectItemText>{option.label}</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                ))}
              </SelectList>
            </SelectPopup>
          </Select>
        )}
      </div>
      <TableContainer aria-label={`${label} results`}>
        <Table aria-label={label} aria-busy={loading || undefined}>
          <TableHeader>
            <TableRow>
              {columns.map((column) => {
                const sorted = sort?.id === column.id;
                const Icon = sorted ? (sort.descending ? ArrowDown : ArrowUp) : ArrowUpDown;
                return (
                  <TableHead
                    key={column.id}
                    scope="col"
                    className={column.align === 'end' ? 'text-end' : undefined}
                    aria-sort={sorted ? (sort.descending ? 'descending' : 'ascending') : undefined}
                  >
                    {column.compare ? (
                      <Button
                        size="sm"
                        intent="neutral"
                        variant="ghost"
                        className={cn(
                          '-ms-2 h-7 gap-1 px-2',
                          !sorted && 'text-muted-foreground',
                          column.align === 'end' && 'ms-0 -me-2',
                        )}
                        onClick={() => {
                          setSort({ id: column.id, descending: sorted && !sort.descending });
                          setPage(0);
                        }}
                      >
                        {column.header}
                        <Icon aria-hidden="true" className="size-3" />
                      </Button>
                    ) : (
                      column.header
                    )}
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading &&
              Array.from({ length: Math.min(limit, rows.length || limit, 10) }, (_, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: static loading placeholders have no row identity
                <TableRow key={index} aria-hidden="true">
                  {columns.map((column) => (
                    <TableCell key={column.id}>
                      <Skeleton shape="text" className="max-w-28" />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            {!loading &&
              !error &&
              matches.slice(start, start + limit).map((row) => (
                <TableRow key={rowKey(row)}>
                  {columns.map((column) => (
                    <TableCell key={column.id} className={column.align === 'end' ? 'text-end' : undefined}>
                      {column.cell(row)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      {loading ? (
        <p role="status" className={cn(typeScale.bodySmall, 'text-muted-foreground')}>
          Loading records…
        </p>
      ) : error || !matches.length ? (
        <EmptyState data-slot="data-table-status" variant={error ? 'outline' : 'ghost'} size="sm">
          <EmptyStateIcon>
            <StatusIcon aria-hidden="true" />
          </EmptyStateIcon>
          <EmptyStateTitle role="status">{message}</EmptyStateTitle>
          {error && onRetry && (
            <EmptyStateActions>
              <Button variant="outline" size="sm" onClick={onRetry}>
                Retry
              </Button>
            </EmptyStateActions>
          )}
          {!error && noMatches && (
            <EmptyStateActions>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setQuery('');
                  setFilterValue('');
                  setPage(0);
                }}
              >
                Clear filters
              </Button>
            </EmptyStateActions>
          )}
        </EmptyState>
      ) : (
        <div
          data-slot="data-table-pagination"
          className={cn(
            typeScale.caption,
            'flex items-center justify-between gap-2 border-t border-border pt-2 text-muted-foreground',
          )}
        >
          <span aria-live="polite" className="tabular-nums">
            {start + 1}–{Math.min(start + limit, matches.length)} of {matches.length}
          </span>
          <div className="flex gap-1">
            <Button
              size="sm"
              intent="neutral"
              variant="ghost"
              className="size-8 p-0"
              disabled={current === 0}
              aria-label="Previous page"
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft className="rtl:rotate-180" />
            </Button>
            <Button
              size="sm"
              intent="neutral"
              variant="ghost"
              className="size-8 p-0"
              disabled={current + 1 >= pageCount}
              aria-label="Next page"
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight className="rtl:rotate-180" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

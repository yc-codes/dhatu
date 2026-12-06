import { afterEach, expect, mock, test } from 'bun:test';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { DataTable, type DataTableProps } from '@/registry/dhatu/ui/data-table';

afterEach(cleanup);

const props: DataTableProps<string> = {
  label: 'Rooms',
  rows: ['West', 'North', 'East'],
  columns: [{ id: 'name', header: 'Name', cell: (name) => name, compare: (a, b) => a.localeCompare(b) }],
  rowKey: (name) => name,
  searchText: (name) => name,
  pageSize: 2,
};

test('search and sort restart pagination, and a shrinking collection stays on a valid page', () => {
  const { rerender } = render(<DataTable {...props} />);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  expect(screen.getByText('3–3 of 3')).toBeDefined();
  const search = screen.getByRole('searchbox');
  fireEvent.change(search, { target: { value: 'north' } });
  expect(screen.getByRole('cell', { name: 'North' })).toBeDefined();
  expect(screen.getByText('1–1 of 1')).toBeDefined();
  fireEvent.change(search, { target: { value: 'unknown' } });
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  fireEvent.click(screen.getByRole('button', { name: 'Name' }));
  expect(screen.getByRole('columnheader').getAttribute('aria-sort')).toBe('ascending');
  expect(screen.getAllByRole('cell').map((cell) => cell.textContent)).toEqual(['East', 'North']);
  fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
  rerender(<DataTable {...props} rows={['West']} />);
  expect(screen.getByText('1–1 of 1')).toBeDefined();
});

test('loading and request errors take precedence over empty and filtered results', () => {
  const retry = mock();
  const { rerender } = render(<DataTable {...props} rows={[]} loading error="Offline" onRetry={retry} />);
  expect(screen.getByRole('status').textContent).toBe('Loading records…');
  expect(screen.getByRole('table').getAttribute('aria-busy')).toBe('true');
  expect(screen.getAllByRole('row')).toHaveLength(1);
  expect(screen.getByRole('table').querySelectorAll('tbody tr[aria-hidden="true"]')).toHaveLength(props.pageSize ?? 0);
  expect(screen.queryByRole('button', { name: 'Retry' })).toBeNull();
  rerender(<DataTable {...props} rows={[]} error="Offline" onRetry={retry} />);
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  expect(retry).toHaveBeenCalledTimes(1);
  rerender(<DataTable {...props} rows={[]} emptyMessage="No rooms yet." />);
  expect(screen.getByRole('status').textContent).toBe('No rooms yet.');
  expect(screen.queryByRole('button', { name: 'Clear filters' })).toBeNull();
});

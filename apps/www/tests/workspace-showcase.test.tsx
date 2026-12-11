import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { WorkspaceShowcase } from '@/components/home/workspace-showcase';

afterEach(cleanup);

test('homepage studio previews share demo state and link to the selected workspace view', async () => {
  render(<WorkspaceShowcase />);
  const overview = screen.getByRole('tabpanel', { name: 'Overview' });
  expect(within(overview).getByRole('heading', { name: 'Studio overview', level: 3 })).toBeDefined();
  expect(screen.getByRole('link', { name: 'Open overview in Studio' }).getAttribute('href')).toBe(
    '/workspace/overview',
  );
  fireEvent.click(within(overview).getByRole('button', { name: 'Confirm Theo Park' }));
  await waitFor(() => expect(within(overview).queryByRole('button', { name: 'Confirm Theo Park' })).toBeNull());

  fireEvent.click(screen.getByRole('tab', { name: 'Bookings' }));
  const bookings = await screen.findByRole('tabpanel', { name: 'Bookings' });
  expect(screen.getByRole('link', { name: 'Open bookings in Studio' }).getAttribute('href')).toBe(
    '/workspace/bookings',
  );
  expect(within(within(bookings).getByRole('row', { name: /Theo Park/ })).getByText('Confirmed')).toBeDefined();

  fireEvent.click(screen.getByRole('tab', { name: 'Agenda' }));
  const agenda = await screen.findByRole('tabpanel', { name: 'Agenda' });
  expect(within(agenda).getByText('Theo Park')).toBeDefined();
  expect(screen.getByRole('link', { name: 'Open agenda in Studio' }).getAttribute('href')).toBe('/workspace/agenda');
});

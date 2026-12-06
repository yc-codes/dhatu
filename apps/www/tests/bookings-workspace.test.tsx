import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { useState } from 'react';
import { type Booking, BookingsWorkspace } from '@/registry/dhatu/blocks/bookings-workspace';

afterEach(cleanup);

const booking: Booking = {
  id: 'first',
  guest: 'Mira',
  service: 'Review',
  date: '2026-12-10',
  time: '09:30',
  status: 'Confirmed',
};

test('each workspace formats the same studio date with its own locale and owns its overlay', async () => {
  render(
    <>
      <BookingsWorkspace bookings={[booking]} locale="en-US" onSave={async () => {}} />
      <BookingsWorkspace bookings={[booking]} locale="en-GB" onSave={async () => {}} />
    </>,
  );
  const [us, gb] = screen.getAllByRole('region', { name: 'Bookings workspace' });
  expect(within(us).getByText('Dec 10, 2026')).toBeDefined();
  expect(within(gb).getByText('10 Dec 2026')).toBeDefined();
  fireEvent.click(within(gb).getByRole('button', { name: 'Edit booking for Mira' }));
  expect(await within(gb).findByRole('dialog', { name: 'Edit booking' })).toBeDefined();
  expect(us.querySelector('[data-slot="drawer-popup"]')).toBeNull();
});

function Workspace() {
  const [rows, setRows] = useState([booking]);
  return <BookingsWorkspace bookings={rows} onSave={async (edited) => setRows([{ ...edited, guest: 'New name' }])} />;
}
test('a saved record can leave the results while the drawer remains mounted to restore focus', async () => {
  render(<Workspace />);
  const search = screen.getByRole('searchbox');
  fireEvent.change(search, { target: { value: 'Mira' } });
  const trigger = screen.getByRole('button', { name: 'Edit booking for Mira' });
  trigger.focus();
  fireEvent.click(trigger);
  const drawer = await screen.findByRole('dialog');
  fireEvent.click(within(drawer).getByRole('button', { name: 'Save changes' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  await waitFor(() =>
    expect(screen.getByText('Saved booking for Mira. It is no longer in the current results.')).toBeDefined(),
  );
  expect((search as HTMLInputElement).value).toBe('Mira');
  await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('heading', { name: 'Bookings' })));
});

import { afterEach, expect, mock, test } from 'bun:test';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { CopyAction } from '@/components/copy-action';
import { Gallery } from '@/components/home/gallery';
import { InstallCommand } from '@/components/install-command';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Lightbox, LightboxPopup, LightboxTrigger } from '@/registry/dhatu/ui/lightbox';

afterEach(cleanup);

test('gallery preserves the mosaic reading order and interactive previews', () => {
  render(<Gallery />);
  const tiles = screen.getAllByRole('article');
  expect(tiles.map((tile) => within(tile).getByRole('heading', { level: 3 }).textContent)).toEqual([
    'Deployment console',
    'Session details',
    'Studio capacity',
    'Follow-up',
    'Session invoice',
    'Studio preferences',
  ]);
  expect(within(tiles[0]).getByRole('tab', { name: 'Schedule' }).getAttribute('aria-selected')).toBe('true');
  fireEvent.click(within(tiles[0]).getByRole('tab', { name: 'Release' }));
  expect(within(tiles[0]).getByRole('button', { name: 'Review deployment' })).toBeDefined();
  fireEvent.click(within(tiles[2]).getByRole('button', { name: 'Month' }));
  expect(within(tiles[2]).getByRole('button', { name: 'Month' }).getAttribute('aria-pressed')).toBe('true');
  expect(within(tiles[3]).getByRole('link', { name: 'file-picker' }).getAttribute('href')).toBe(
    '/docs/components/file-picker',
  );
  expect(within(tiles[4]).getByRole('region', { name: 'Session invoice items' })).toBeDefined();
});

const images = [
  { src: '/first.png', alt: 'First image' },
  { src: '/second.png', alt: 'Second image' },
];

test('Lightbox clamps the initial index, navigates with arrows and resets zoom', async () => {
  render(
    <Lightbox defaultOpen>
      <LightboxPopup title="Gallery" images={images} initialIndex={10} />
    </Lightbox>,
  );
  const dialog = await screen.findByRole('dialog');
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Next' }).disabled).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Zoom image' }));
  expect(screen.getByRole('button', { name: 'Fit image' }).getAttribute('aria-pressed')).toBe('true');
  fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
  expect(screen.getByRole('button', { name: 'Zoom image' }).getAttribute('aria-pressed')).toBe('false');
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Previous' }).disabled).toBe(true);
  fireEvent.keyDown(dialog, { key: 'ArrowRight' });
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Next' }).disabled).toBe(true);
});

test('Lightbox starts at the initial image again after it is closed and reopened', async () => {
  render(
    <Lightbox>
      <LightboxTrigger>Open</LightboxTrigger>
      <LightboxPopup title="Gallery" images={images} />
    </Lightbox>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  fireEvent.keyDown(await screen.findByRole('dialog'), { key: 'ArrowRight' });
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Previous' }).disabled).toBe(false);
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  await screen.findByRole('dialog');
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Previous' }).disabled).toBe(true);
});

test('Lightbox renders an empty state without navigation or zoom', async () => {
  render(
    <Lightbox defaultOpen>
      <LightboxPopup title="Empty gallery" images={[]} />
    </Lightbox>,
  );
  expect(await screen.findByText('No images')).toBeDefined();
  expect(screen.queryByRole('button', { name: 'Next' })).toBeNull();
  expect(screen.queryByRole('button', { name: 'Zoom' })).toBeNull();
});

test('Calendar retains the default day styles when custom classes are supplied', () => {
  const { container } = render(
    <Calendar
      mode="range"
      month={new Date(2026, 11, 1)}
      selected={{ from: new Date(2026, 11, 3), to: new Date(2026, 11, 6) }}
      classNames={{ day_button: 'font-mono' }}
    />,
  );
  const middle = container.querySelector('[data-day="2026-12-04"]');
  expect(middle?.classList.contains('range-middle')).toBe(true);
  expect(middle?.classList.contains('bg-accent')).toBe(true);
  expect(middle?.querySelector('button')?.classList.contains('font-mono')).toBe(true);
  expect(middle?.querySelector('button')?.classList.contains('size-(--calendar-cell)')).toBe(true);
});

test('CopyAction announces success and failure', async () => {
  const original = navigator.clipboard.writeText;
  const writeText = mock(async (_value: string) => {});
  navigator.clipboard.writeText = writeText;
  try {
    render(<CopyAction value="example" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
    await waitFor(() => expect(screen.getByRole('status').textContent).toBe('Copied'));
    expect(writeText).toHaveBeenCalledWith('example');
    writeText.mockImplementation(async () => {
      throw new Error('Clipboard denied');
    });
    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
    await waitFor(() => expect(screen.getByRole('status').textContent).toBe('Failed'));
  } finally {
    navigator.clipboard.writeText = original;
  }
});

test('InstallCommand synchronizes and persists the manager across instances', () => {
  localStorage.setItem('dhatu-package-manager', 'bun');
  const { unmount } = render(
    <>
      <InstallCommand command="first" />
      <InstallCommand command="second" />
    </>,
  );
  fireEvent.click(screen.getAllByRole('button', { name: 'pnpm' })[0]);
  expect(screen.getByText('pnpm dlx first')).toBeDefined();
  expect(screen.getByText('pnpm dlx second')).toBeDefined();
  expect(localStorage.getItem('dhatu-package-manager')).toBe('pnpm');
  unmount();
  render(<InstallCommand command="third" />);
  expect(screen.getByText('pnpm dlx third')).toBeDefined();
  act(() => {
    localStorage.setItem('dhatu-package-manager', 'bun');
    window.dispatchEvent(new Event('storage'));
  });
});

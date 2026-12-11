import { afterEach, expect, mock, test } from 'bun:test';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { ApiSection } from '@/components/api-section';
import { CopyAction } from '@/components/copy-action';
import { HashTabs } from '@/components/hash-tabs';
import { Gallery } from '@/components/home/gallery';
import { InstallCommand } from '@/components/install-command';
import { SitePalette } from '@/components/site-palette';
import { ThemeCustomizer } from '@/components/theme-customizer';
import { palettesFromRegistry } from '@/lib/presets';
import { Calendar } from '@/registry/dhatu/ui/calendar';
import { Lightbox, LightboxPopup, LightboxTrigger } from '@/registry/dhatu/ui/lightbox';
import { TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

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

test('Calendar with dropdowns offers the months and the bounded years, and moves when one is chosen', () => {
  render(
    <Calendar
      captionLayout="dropdown"
      defaultMonth={new Date(1990, 5)}
      startMonth={new Date(1988, 0)}
      endMonth={new Date(1992, 11)}
      classNames={{ dropdown_root: 'font-mono' }}
    />,
  );
  const month = screen.getByRole('combobox', { name: 'Choose the Month' }) as HTMLSelectElement;
  const year = screen.getByRole('combobox', { name: 'Choose the Year' }) as HTMLSelectElement;
  expect([...month.options].map((option) => option.textContent).slice(0, 3)).toEqual(['Jan', 'Feb', 'Mar']);
  expect([...year.options].map((option) => option.value)).toEqual(['1988', '1989', '1990', '1991', '1992']);
  // The select is invisible over its label, so the ring is drawn on the wrapper.
  expect(month.classList.contains('opacity-0')).toBe(true);
  expect(month.parentElement?.classList.contains('has-[:focus-visible]:outline-ring')).toBe(true);
  expect(month.parentElement?.classList.contains('font-mono')).toBe(true);
  fireEvent.change(year, { target: { value: '1992' } });
  expect(screen.getByRole('grid', { name: 'June 1992' })).toBeTruthy();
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

test('ApiSection is collapsed, keeps the heading anchor and opens for a link into it', () => {
  const { container } = render(
    <>
      <a href="#props">Props</a>
      <ApiSection>
        <h2 id="api">API</h2>
        <h3 id="props">Props</h3>
      </ApiSection>
    </>,
  );
  const details = container.querySelector('details') as HTMLDetailsElement;
  expect(details.open).toBe(false);
  expect(details.querySelector('summary h2')?.id).toBe('api');
  expect(details.querySelectorAll('#api')).toHaveLength(1);
  expect(details.querySelector('summary')?.textContent).toContain('Show');
  fireEvent.click(screen.getByRole('link', { name: 'Props' }));
  expect(details.open).toBe(true);
});

test('ThemeCustomizer applies and stores the palette, radius and density, and resets them', async () => {
  localStorage.clear();
  const palettes = palettesFromRegistry((await import('../registry.json')).default.items);
  const { container } = render(
    <SitePalette palettes={palettes}>
      <ThemeCustomizer />
    </SitePalette>,
  );
  const css = () => [...container.querySelectorAll('style')].map((style) => style.textContent).join('\n');
  fireEvent.click(screen.getByRole('button', { name: 'Customize theme' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Emerald' }));
  expect(screen.getByRole('button', { name: '1' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.queryByRole('button', { name: '0.25' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: '0.5' }));
  fireEvent.click(screen.getByRole('button', { name: 'Compact' }));
  expect(localStorage.getItem('dhatu-site-palette')).toBe('theme=emerald&radius=0.5&density=compact');
  expect(css()).toContain('--radius: 0.5rem;');
  expect(css()).toContain('--spacing: 0.225rem;');
  expect(css()).toContain(`--primary: ${palettes.find((palette) => palette.id === 'emerald')?.light.primary};`);
  fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
  expect(localStorage.getItem('dhatu-site-palette')).toBe('');
  expect(css()).not.toContain('--radius: 0.5rem;');
});

test('HashTabs opens the tab the address names, and follows a later change', async () => {
  window.location.hash = '#sizes';
  render(
    <HashTabs ids={['default', 'variants', 'sizes']}>
      <TabsList>
        <TabsTab value="default">Default</TabsTab>
        <TabsTab value="variants" id="variants">
          Variants
        </TabsTab>
        <TabsTab value="sizes" id="sizes">
          Sizes
        </TabsTab>
      </TabsList>
      <TabsPanel value="default">Default panel</TabsPanel>
      <TabsPanel value="variants">Variants panel</TabsPanel>
      <TabsPanel value="sizes">Sizes panel</TabsPanel>
    </HashTabs>,
  );
  await waitFor(() => expect(screen.getByRole('tab', { name: 'Sizes' }).getAttribute('aria-selected')).toBe('true'));
  window.location.hash = '#variants';
  act(() => {
    window.dispatchEvent(new Event('hashchange'));
  });
  await waitFor(() => expect(screen.getByRole('tab', { name: 'Variants' }).getAttribute('aria-selected')).toBe('true'));
  fireEvent.click(screen.getByRole('tab', { name: 'Default' }));
  expect(screen.getByRole('tab', { name: 'Default' }).getAttribute('aria-selected')).toBe('true');
  window.location.hash = '';
});

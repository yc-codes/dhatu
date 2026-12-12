import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SitePalette } from '@/components/site-palette';
import { StudioCatalogue } from '@/components/workspace/catalogue';
import { StudioProvider } from '@/components/workspace/studio';
import { palettesFromRegistry } from '@/lib/presets';
import { studioDesigns } from '@/lib/studio-catalogue';
import registry from '../registry.json';

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '', '/');
  localStorage.removeItem('dhatu-studio-board');
});

test('Studio extends the same feed, stops at the last design and resets the batch on filter changes', () => {
  catalogue();
  const list = screen.getByRole('list', { name: 'Interactive designs' });
  expect(list.children.length).toBe(12);
  const first = list.firstElementChild;
  for (const size of [24, 36, 48]) {
    fireEvent.click(screen.getByRole('button', { name: 'Show more designs' }));
    expect(list.children.length).toBe(size);
    expect(list.firstElementChild).toBe(first);
  }
  expect(screen.queryByText('Show more designs')).toBeNull();
  expect(screen.getByText('Back to top')).toBeDefined();
  fireEvent.click(screen.getByRole('button', { name: 'Content' }));
  expect(list.children.length).toBeLessThan(12);
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  expect(list.children.length).toBe(12);
});

function catalogue() {
  return render(
    <SitePalette palettes={palettesFromRegistry(registry.items)}>
      <StudioProvider>
        <StudioCatalogue catalogue={studioDesigns} />
      </StudioProvider>
    </SitePalette>,
  );
}

function click(name: string) {
  fireEvent.click(screen.getByRole('button', { name }));
}

test('Studio combines component search with categories and can recover from no matches', () => {
  catalogue();
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search designs' }), { target: { value: '  NUMBER field ' } });
  expect(screen.getByText('1 design')).toBeDefined();
  expect(screen.getByRole('button', { name: 'Code for Team plan' })).toBeDefined();
  click('Data');
  expect(screen.getByText('No matching designs')).toBeDefined();
  click('Clear filters');
  expect(screen.getByText('48 designs')).toBeDefined();
});

test('board order survives a reload, preview hides editing controls and the layout matches the order', async () => {
  const first = catalogue();
  click('Add Revenue to board');
  click('Add Launch checklist to board');
  click('Board 2');
  click('Clear board');
  expect(screen.getByText('Build your board')).toBeDefined();
  click('Undo clear');
  click('Move Revenue later');
  expect(new URLSearchParams(window.location.search).get('board')).toBe('launch-checklist,revenue-card');
  click('Preview');
  expect(screen.queryByRole('button', { name: 'Move Revenue earlier' })).toBeNull();
  click('Edit');
  click('Catalogue');
  first.unmount();
  catalogue();
  click('Board 2');
  click('Export board');
  const popup = await screen.findByRole('dialog');
  expect(popup.textContent).toContain('add @dhatu/launch-checklist @dhatu/revenue-card');
  fireEvent.click(screen.getByRole('tab', { name: 'Layout' }));
  const code = popup.querySelector('pre')?.textContent ?? '';
  const file = screen.getByRole('link', { name: 'Download studio-board.tsx' });
  expect(decodeURIComponent(file.getAttribute('href')?.split(',')[1] ?? '')).toBe(code);
  expect(code).toContain('<LaunchChecklist />');
  expect(code.indexOf('<RevenueCard />')).toBeGreaterThan(code.indexOf('<LaunchChecklist />'));
});

test('shared selections ignore unknown items and duplicates, and leave the saved board alone', () => {
  localStorage.setItem('dhatu-studio-board', 'team-directory');
  window.history.replaceState(null, '', '/workspace?board=not-an-item,revenue-card,revenue-card');
  const shared = catalogue();
  expect(screen.getByRole('list', { name: 'Board designs' }).children.length).toBe(1);
  expect(localStorage.getItem('dhatu-studio-board')).toBe('team-directory');
  shared.unmount();
  window.history.replaceState(null, '', '/workspace?design=chart-bar');
  catalogue();
  expect(screen.getByRole('list', { name: 'Interactive designs' }).children.length).toBe(1);
  expect(screen.getByRole('button', { name: 'Code for Print orders' })).toBeDefined();
  click('Catalogue');
  click('Board 1');
  click('Remove Team directory from board');
  expect(screen.getByText('Build your board')).toBeDefined();
  click('Team settings');
  expect(screen.getByRole('list', { name: 'Board designs' }).children.length).toBe(4);
});

import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SitePalette } from '@/components/site-palette';
import { StudioCatalogue } from '@/components/workspace/catalogue';
import { StudioProvider } from '@/components/workspace/studio';
import { palettesFromRegistry } from '@/lib/presets';
import registry from '../registry.json';

afterEach(cleanup);

test('Studio extends the same feed, stops at the last design and resets the batch on filter changes', () => {
  render(
    <SitePalette palettes={palettesFromRegistry(registry.items)}>
      <StudioProvider>
        <StudioCatalogue />
      </StudioProvider>
    </SitePalette>,
  );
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

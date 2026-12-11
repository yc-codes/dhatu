import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ChartCatalog } from '@/components/docs/chart-catalog';
import { ComponentCatalog } from '@/components/docs/component-catalog';
import { chartRedirect } from '../cloudflare/worker';
import charts from '../content/docs/charts/meta.json';
import components from '../content/docs/components/meta.json';

const groups = [
  {
    title: 'Actions',
    items: [
      { title: 'Button', url: '/docs/components/button' },
      { title: 'Button Group', url: '/docs/components/button-group' },
    ],
  },
  { title: 'Forms', items: [{ title: 'Checkbox Group', url: '/docs/components/checkbox-group' }] },
];

afterEach(() => {
  cleanup();
  window.history.replaceState(null, '');
});

test('component filters combine with category selection and survive returning to the directory', async () => {
  const { unmount } = render(<ComponentCatalog groups={groups} />);
  const input = screen.getByRole('searchbox');
  fireEvent.change(input, { target: { value: ' GROUP ' } });
  expect(screen.getAllByRole('link')).toHaveLength(2);
  fireEvent.click(screen.getByRole('button', { name: 'All categories' }));
  fireEvent.click(await screen.findByRole('menuitemradio', { name: /Actions/ }));
  expect(screen.getAllByRole('link')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'List view' }));
  unmount();
  render(<ComponentCatalog groups={groups} />);
  expect(screen.getByRole('button', { name: 'List view' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getByRole('link').getAttribute('href')).toBe('/docs/components/button-group');
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'checkbox-group' } });
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(screen.getAllByRole('link')).toHaveLength(3);
});

test('each component and chart in navigation has one illustrated directory link', () => {
  const entries = (pages: string[], section: string) =>
    pages.filter((name) => !name.startsWith('---')).map((name) => ({ title: name, url: `/docs/${section}/${name}` }));
  const controls = entries(components.pages, 'components');
  controls.push({ title: 'Chart', url: '/docs/charts' });
  const plots = entries(charts.pages, 'charts');
  const { container } = render(
    <>
      <ComponentCatalog groups={[{ title: 'Components', items: controls }]} />
      <ChartCatalog items={plots.map((item) => ({ ...item, count: 1 }))} />
    </>,
  );
  const urls = [...container.querySelectorAll('a:has(.catalog-paper)')].map((link) => link.getAttribute('href'));
  expect(new Set(urls).size).toBe(controls.length + plots.length);
  expect(urls.filter((url) => url === '/docs/charts')).toHaveLength(1);
  expect(urls).not.toContain('/docs/components/chart');
  expect(urls).not.toContain('/docs/charts/index');
});

test('legacy chart bookmarks and Markdown links point to the same reference', () => {
  const redirect = (path: string) => chartRedirect(new URL(path, 'https://example.org'));
  expect(redirect('/docs/components/chart')).toBe('/docs/charts');
  expect(redirect('/docs/components/chart/?from=docs')).toBe('/docs/charts?from=docs');
  expect(redirect('/docs/components/chart.md')).toBe('/docs/charts.md');
  expect(redirect('/docs/charts')).toBeUndefined();
  expect(redirect('/docs/components/button')).toBeUndefined();
});

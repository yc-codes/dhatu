import { afterEach, expect, test } from 'bun:test';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { printSvg } from '@/components/home/print';
import { HomeShowcase } from '@/components/home/showcase';
import { SitePalette } from '@/components/site-palette';
import { palettesFromRegistry } from '@/lib/presets';
import registry from '../registry.json';

const palettes = palettesFromRegistry(registry.items);
const groups = [
  { title: 'Actions', items: [{ title: 'Button Group', url: '/docs/components/button-group' }] },
  { title: 'Forms', items: [{ title: 'Slider', url: '/docs/components/slider' }] },
];

function home() {
  render(
    <SitePalette palettes={palettes}>
      <HomeShowcase groups={groups} />
    </SitePalette>,
  );
}

afterEach(() => {
  cleanup();
  localStorage.removeItem('dhatu-site-palette');
});

test('component index filters by title, slug and section without losing the docs link', () => {
  home();
  const input = screen.getByRole('searchbox', { name: 'Filter components' });
  const filter = (value: string) => fireEvent.change(input, { target: { value } });
  filter(' BUTTON-group ');
  expect(screen.getByRole('link', { name: 'Button Group' }).getAttribute('href')).toBe('/docs/components/button-group');
  expect(screen.queryByRole('link', { name: 'Slider' })).toBeNull();
  filter('forms');
  expect(screen.getByRole('link', { name: 'Slider' })).toBeDefined();
  filter('missing');
  expect(screen.getByText('No components match your search.')).toBeDefined();
  filter('');
  expect(screen.getByRole('link', { name: 'Button Group' })).toBeDefined();
});

test('the print preview and download share the same artwork as the palette and pattern change', async () => {
  home();
  const studio = within(screen.getByRole('tabpanel', { name: 'Print studio' }));
  const image = studio.getByRole('img');
  const download = studio.getByRole('link', { name: /Download print/ });
  expect(image.getAttribute('src')).toBe('/ridge.svg');
  fireEvent.click(studio.getByRole('button', { name: 'Indigo' }));
  await userEvent.setup().click(studio.getByRole('switch', { name: 'Reverse ink' }));
  expect(download.getAttribute('href')).toBe(image.getAttribute('src'));
  expect(download.getAttribute('download')).toBe('dhatu-ridge-indigo-8-reverse.svg');
  fireEvent.click(studio.getByRole('button', { name: 'Loom' }));
  expect(download.getAttribute('download')).toBe('dhatu-loom-indigo-18-reverse.svg');
  expect(download.getAttribute('href')).toBe(image.getAttribute('src'));
  fireEvent.click(studio.getByRole('button', { name: 'Ridge' }));
  expect(download.getAttribute('download')).toBe('dhatu-ridge-indigo-8-reverse.svg');
});

test('a print is repeatable and the layer slider changes the landscape', () => {
  const print = (layers: number) => printSvg('Ridge', layers, palettes[0], false);
  expect(print(4)).toBe(print(4));
  expect(print(4).match(/<linearGradient /g)).toHaveLength(4);
  expect(print(12).match(/<linearGradient /g)).toHaveLength(12);
});

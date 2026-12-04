// Generates src/styles/dhatu.css from the `theme` item in registry.json, so the docs site and the
// published registry can never drift apart. Run through `bun run registry:build`.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

type CssVars = Record<'theme' | 'light' | 'dark', Record<string, string>>;

const root = path.join(import.meta.dirname, '..');
const registry = JSON.parse(await readFile(path.join(root, 'registry.json'), 'utf8'));
const theme = registry.items.find((item: { name: string }) => item.name === 'theme');
if (!theme) throw new Error('registry.json has no "theme" item');

const { theme: scale, light, dark } = theme.cssVars as CssVars;
const isColor = (value: string) => /^(oklch|oklab|rgb|hsl|color|#)/.test(value);
const block = (selector: string, vars: [string, string][]) =>
  `${selector} {\n${vars.map(([name, value]) => `  --${name}: ${value};`).join('\n')}\n}`;

const css = [
  '/* Generated from registry.json by scripts/build-tokens.ts. Do not edit by hand. */',
  block(':root', Object.entries(light)),
  block('.dark', Object.entries(dark)),
  block('@theme inline', [
    ...Object.entries(light)
      .filter(([, value]) => isColor(value))
      .map(([name]): [string, string] => [`color-${name}`, `var(--${name})`]),
    ...Object.entries(scale),
  ]),
].join('\n\n');

await writeFile(path.join(root, 'src/styles/dhatu.css'), `${css}\n`);
console.log('✓ src/styles/dhatu.css');

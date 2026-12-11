import { expect, test } from 'bun:test';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import meta from '../content/docs/components/meta.json';
import registry from '../registry.json';
import apiReference from '../src/generated/api-reference.json';
import { gitConfig, siteUrl } from '../src/lib/shared';

const root = path.join(import.meta.dirname, '..');
const ui = path.join(root, 'registry/dhatu/ui');
const examples = readFileSync(path.join(root, 'registry/dhatu/examples/index.ts'), 'utf8');

// These components deliberately separate border width from its colour (variant/intent
// classes, or a conditional state class). Check that the file still declares a colour.
const composedBorders = new Set([
  'alert',
  'badge',
  'button',
  'chip',
  'disclosure',
  'drawer',
  'empty-state',
  'lightbox',
  'stepper',
  'toggle',
]);
const borderWidth = /(?:^|\s)(?:\S+:)?border(?:-[tbselrxy])?(?:\s|$)/;
const borderColor =
  /(?:^|\s)(?:\S+:)?border-(?:border|input|transparent|primary|destructive|muted|foreground|sidebar-border|current|\(--[\w-]+\))(?:\/\d+)?(?:\s|$)/;
const divideWidth = /(?:^|\s)(?:\S+:)?divide-[xy](?:\s|$)/;
const divideColor = /(?:^|\s)(?:\S+:)?divide-border(?:\s|$)/;

for (const file of readdirSync(ui).filter((name) => name.endsWith('.tsx'))) {
  const name = file.slice(0, -4);
  const source = readFileSync(path.join(ui, file), 'utf8');
  const code = source.replace(/^\s*\/\/.*$/gm, '');
  const strings = Array.from(code.matchAll(/(['"`])((?:\\.|(?!\1)[^\n])*?)\1/g), (match) => match[2]);

  test(`${name}: registry, docs, examples and source guardrails`, () => {
    expect(
      registry.items.some(
        (item) => item.name === name && item.files?.some((entry) => entry.path === `registry/dhatu/ui/${file}`),
      ),
    ).toBe(true);
    // The Chart component and the gallery share one reference in the Charts section.
    if (name === 'chart') expect(meta.pages).not.toContain(name);
    else expect(meta.pages).toContain(name);
    const reference = path.join(root, 'content/docs', name === 'chart' ? 'charts/index.mdx' : `components/${name}.mdx`);
    expect(existsSync(reference)).toBe(true);
    expect(examples).toContain(`'./${name}-`);
    expect(readFileSync(reference, 'utf8')).toContain(`<ApiReference name="${name}" />`);
    expect(Object.keys(apiReference)).toContain(name);
    expect(source).toContain('data-slot');
    expect(code).not.toContain('compoundVariants');
    if (composedBorders.has(name)) expect(strings.some((value) => borderColor.test(value))).toBe(true);
    for (const value of strings) {
      expect(value).not.toMatch(/(?:^|\s)(?:[\w-]+:)*outline-none(?:\s|$)/);
      expect(value).not.toMatch(/(?:^|\s)dark:[^\s]+/);
      // Text sizes come from the type roles in lib/foundations, so a theme can retune them.
      expect(value).not.toMatch(/(?:^|\s)text-(?:xs|sm|base)(?:\s|$)/);
      // Timing and the overlay layer come from tokens, so a theme can change them in one place.
      expect(value).not.toMatch(/(?:^|[\s:])duration-(?:[1-9]\d*|\[)/);
      expect(value).not.toMatch(/(?:^|[\s:])z-(?:[2-9]\d|\d{3,})(?:\s|$)/);
      if (value.includes(' ') && borderWidth.test(value) && !composedBorders.has(name))
        expect(value).toMatch(borderColor);
      if (divideWidth.test(value)) expect(value).toMatch(divideColor);
      // Literal hex values inside the colour input are user values rather than styling.
      if (!(name === 'color-picker' && value === '#000000') && !(name === 'chart' && value.startsWith('rgba(${'))) {
        expect(value).not.toMatch(/#[\da-f]{3,8}\b|\b(?:oklch|rgb|rgba)\(/i);
      }
    }
    if (code.includes("lib/foundations'")) {
      const item = registry.items.find((entry) => entry.name === name);
      expect(item?.registryDependencies ?? []).toContain('@dhatu/foundations');
    }
    if (/--dhatu-(?:duration|ease|layer)/.test(code)) {
      const item = registry.items.find((entry) => entry.name === name);
      expect(item?.registryDependencies ?? []).toContain('@dhatu/tokens');
    }
    if (source.startsWith("'use client'")) {
      expect(source).toMatch(/\buse[A-Z]\w*\s*\(|from ['"](?:@tiptap\/react|signature_pad)/);
    }
  });
}

test('skill: installable by name and consistent with the docs', () => {
  const skill = readFileSync(path.join(root, '../../skills/dhatu/SKILL.md'), 'utf8');
  const frontmatter = skill.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  expect(frontmatter).toMatch(/^name: dhatu$/m);
  expect(frontmatter).toMatch(/^description: .{40,}$/m);

  const install = `bunx skills@latest add ${gitConfig.user}/${gitConfig.repo} --skill dhatu`;
  expect(readFileSync(path.join(root, 'content/docs/agents.mdx'), 'utf8')).toContain(install);
  expect(skill).toContain(`https://github.com/${gitConfig.user}/${gitConfig.repo}/issues`);
  expect(skill).toContain(siteUrl);

  // Every component the skill names must be installable.
  for (const [, name] of skill.matchAll(/@dhatu\/([a-z-]+)/g)) {
    expect(registry.items.some((item) => item.name === name)).toBe(true);
  }
});

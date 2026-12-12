import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { designs } from '@/components/workspace/designs';
import { consumerSource } from '@/lib/consumer-source';
import { designLink, designMarkdown, designPrompt } from '@/lib/design-export';
import { DEFAULT_PRESET, palettesFromRegistry, parsePreset, presetOverridesCss } from '@/lib/presets';
import { boardCode, componentName, installDesigns, resolveBoard, studioPath, templates } from '@/lib/studio';
import { studioDesigns } from '@/lib/studio-catalogue';
import { GET } from '@/pages/studio.json';
import registry from '../registry.json';

test('every design has a matching registry file, source, import and dependency list', async () => {
  const catalogue = await GET().json();
  expect(catalogue.designs.map((entry: { id: string }) => entry.id)).toEqual(Object.keys(designs));
  const names = new Set(registry.items.map((item) => item.name));
  expect(names.size).toBe(registry.items.length);
  for (const { id, components, usage } of catalogue.designs) {
    const item = registry.items.find((item) => item.name === id);
    const file = item?.files?.[0];
    expect(file?.path.endsWith(`/${id}.tsx`)).toBe(true);
    const source = readFileSync(`${import.meta.dir}/../${file?.path}`, 'utf8');
    expect(source).toContain('export default');
    expect(usage).toBe(`import ${componentName(id)} from '@/components/${id}';`);
    for (const [, part] of source.matchAll(/from '@\/registry\/dhatu\/(?:ui|lib)\/([^']+)'/g)) {
      expect(names.has(part)).toBe(true);
      expect(components).toContain(part);
    }
    expect(consumerSource(source)).not.toMatch(/@\/(registry|components\/(home|workspace))/);
    expect(source).not.toMatch(/from '(\.\/|fumadocs|astro)/);
    expect(source).not.toMatch(/\btext-(xs|sm|base)\b/);
  }
  for (const template of templates) {
    const items = resolveBoard(studioDesigns, template.items.join(','));
    expect(items.map((item) => item.id)).toEqual(template.items);
    const layout = boardCode(items);
    for (const item of items) expect(layout).toContain(`<${componentName(item.id)} />`);
  }
});

test('shared previews and agent exports use the same allowlisted designs and live theme', () => {
  const palettes = palettesFromRegistry(registry.items);
  const preset = parsePreset(
    {
      ...DEFAULT_PRESET,
      theme: 'rose',
      font: 'geist',
      radius: 'full',
      density: 'compact',
      scale: 'large',
      shadow: 'raised',
    },
    palettes,
  );
  const palette = palettes.find((item) => item.id === preset.theme);
  if (!palette) throw new Error('Rose missing');
  const items = resolveBoard(studioDesigns, 'revenue-card,../broken,chart-area,revenue-card');
  const command = installDesigns(items);
  expect(command).toBe('shadcn@latest add @dhatu/revenue-card @dhatu/chart-area');
  const link = designLink(items, preset, true);
  expect(studioPath(link)).toBe('/workspace?board=revenue-card,chart-area');
  expect(studioPath('/workspace?design=chart-area&theme=rose')).toBe('/workspace?design=chart-area');
  expect(studioPath('/workspace/inbox?thread=abc-2')).toBe('/workspace/inbox?thread=abc-2');
  expect(studioPath('//external.test')).toBe('/workspace');
  const prompt = designPrompt(items, preset, palette, `bunx ${command}`, true);
  expect(prompt).toContain(link);
  expect(prompt).toContain(boardCode(items));
  expect(prompt).toContain(`bunx ${command}`);
  const markdown = designMarkdown(preset, palette);
  expect(markdown).toContain(palette.dark.primary);
  expect(markdown).toContain(palette.light.primary);
  for (const text of [prompt, markdown]) {
    expect(text).toContain('Geist');
    expect(text).toContain(presetOverridesCss(preset, palette) ?? 'missing overrides');
    expect(text).not.toContain('undefined');
  }
});

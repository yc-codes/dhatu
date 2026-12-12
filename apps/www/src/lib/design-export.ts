import {
  describePreset,
  type Palette,
  type Preset,
  presetFontFamily,
  presetHref,
  presetOverrides,
  presetOverridesCss,
} from './presets';
import { siteUrl } from './shared';
import { boardCode } from './studio';
import type { Design } from './studio-catalogue';

export function designMarkdown(preset: Preset, palette: Palette) {
  const vars = { ...palette.light, ...Object.fromEntries(presetOverrides(preset, palette)) };
  const tokens = [
    'background',
    'foreground',
    'card',
    'card-foreground',
    'primary',
    'primary-foreground',
    'muted',
    'muted-foreground',
    'border',
    'ring',
    'success',
    'warning',
    'destructive',
  ];
  const font = presetFontFamily(preset);
  const overrides = presetOverridesCss(preset, palette);
  return [
    `# Dhatu · ${palette.label}`,
    describePreset(preset, palette),
    `[Edit this preset](${siteUrl}${presetHref(preset)}) · [Component guidelines](${siteUrl}/docs/design-system-guidelines.md)`,
    '## Setup',
    `[Register Dhatu](${siteUrl}/docs/installation.md) in a React and Tailwind CSS v4 project. Installing this palette replaces existing theme colours. Review the diff before applying it.`,
    `\`\`\`sh\nbunx shadcn@latest add @dhatu/${palette.name}\n\`\`\``,
    ...(font ? [`Load ${font} in the app so the preview and installed typography match.`] : []),
    ...(overrides
      ? ['Append these overrides after the palette in the global stylesheet.', `\`\`\`css\n${overrides}\n\`\`\``]
      : []),
    '## Colour',
    'Use semantic utilities and pair each fill with its foreground. Switch the theme with the `.dark` class.',
    [
      '| Token | Light | Dark |',
      '| --- | --- | --- |',
      ...tokens.map((key) => `| \`--${key}\` | ${vars[key]} | ${palette.dark[key] ?? vars[key]} |`),
    ].join('\n'),
    '## Typography and spacing',
    `Use \`typography\` from \`@/lib/foundations\` with the \`${vars['font-sans']}\` stack. Choose heading elements by document structure.`,
    [
      '| Role | Size | Line height |',
      '| --- | --- | --- |',
      ...['caption', 'label', 'body-small', 'body', 'section-title', 'page-title'].map(
        (role) => `| ${role} | ${vars[`dhatu-${role}`]} | ${vars[`dhatu-${role}-leading`]} |`,
      ),
    ].join('\n'),
    `Base radius \`${vars.radius}\`. Spacing unit \`${vars.spacing}\`. Match controls with \`h-control-md\` and group fields with \`gap-form-gap\`. Use \`gap-section-gap\` between sections.`,
    '## Interaction',
    'Keep keyboard navigation and focus management on Base UI parts. Give icon buttons an accessible name and use `focus-visible:outline-2 focus-visible:outline-ring`. Use Dhatu duration tokens for CSS transitions and respect reduced motion.',
  ].join('\n\n');
}

export function designLink(items: Design[], preset: Preset, board: boolean) {
  const ids = items.map((item) => item.id).join(',');
  return `${presetHref(preset, '/workspace')}&${board ? 'board' : 'design'}=${ids}`;
}

export function designPrompt(items: Design[], preset: Preset, palette: Palette, command: string, board: boolean) {
  const overrides = presetOverridesCss(preset, palette);
  const font = presetFontFamily(preset);
  return [
    `Integrate the following Dhatu ${board ? 'layout' : 'design'} into this React project. Use its existing routing and import aliases.`,
    ...items.map((item) => `- ${item.title} (${item.id}) — ${item.description}`),
    `Preview: ${siteUrl}${designLink(items, preset, board)}`,
    `If needed, follow ${siteUrl}/docs/installation.md to register @dhatu. Install with \`${command}\`. Review existing files before replacing them.`,
    `Use the default exports as follows:\n\n\`\`\`tsx\n${boardCode(items)}\n\`\`\``,
    `Theme: ${describePreset(preset, palette)}. Use @dhatu/${palette.name} for a new project. Preserve existing global colours unless a theme change is requested.`,
    ...(font ? [`Load the ${font} font.`] : []),
    ...(overrides
      ? [`Apply these custom properties within the design’s scope:\n\n\`\`\`css\n${overrides}\n\`\`\``]
      : []),
    'Replace demo data with the project’s data where available. Keep the semantic colour tokens, accessible labels and keyboard controls. Verify the result at phone and desktop widths in light and dark modes.',
  ].join('\n');
}

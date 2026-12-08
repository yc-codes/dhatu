import reference from '@/generated/api-reference.json';

export interface ApiProp {
  name: string;
  type: string;
  default?: string;
  description?: string;
  required?: boolean;
  source: string;
}
export interface ApiPart {
  name: string;
  props: ApiProp[];
}

const parts = reference as Record<string, ApiPart[]>;

export function apiParts(name: string): ApiPart[] {
  const found = parts[name];
  if (!found) throw new Error(`No API reference for "${name}". Run \`bun run registry:build\`.`);
  return found;
}

/** The sentence under the tables that accounts for parts with nothing to list. */
export function plainParts(name: string) {
  const names = apiParts(name)
    .filter((part) => part.props.length === 0)
    .map((part) => `\`${part.name}\``);
  if (names.length === 0) return '';
  const list = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  return `${list} ${names.length === 1 ? 'takes' : 'take'} only \`className\` and the attributes of the element ${names.length === 1 ? 'it renders' : 'they render'}.`;
}

const tag = /<ApiReference\s+name="([^"]+)"\s*\/>/g;
const cell = (text: string) => text.replaceAll('|', '\\|');

/** Replaces `<ApiReference />` tags with Markdown tables, for the Markdown served to agents. */
export function inlineApiReference(markdown: string) {
  return markdown.replace(tag, (_, name: string) => {
    const tables = apiParts(name)
      .filter((part) => part.props.length > 0)
      .map((part) => {
        const rows = part.props.map(
          (prop) =>
            `| \`${prop.name}\`${prop.required ? ' (required)' : ''} | \`${cell(prop.type)}\` | ${prop.default ? `\`${cell(prop.default)}\`` : '-'} | ${cell(prop.description ?? '')} |`,
        );
        return `#### ${part.name}\n\n| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
      });
    return [...tables, plainParts(name)].filter(Boolean).join('\n\n');
  });
}

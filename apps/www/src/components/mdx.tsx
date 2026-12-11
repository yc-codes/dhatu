import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { type ComponentProps, isValidElement, type ReactNode } from 'react';
import { ApiReference } from '@/components/api-reference';
import { ApiSection } from '@/components/api-section';
import { ComponentPreview } from '@/components/component-preview';
import { AgentsClients } from '@/components/docs/agents-clients';
import { AgentsReference } from '@/components/docs/agents-reference';
import { ScreenAnatomy, SpacingSpecimen, TokenSwatches, TypeSpecimen } from '@/components/docs/guideline-foundations';
import {
  ActionComparison,
  DialogComparison,
  FieldComparison,
  MotionSpecimen,
  StateMatrix,
  StateRow,
} from '@/components/docs/guideline-patterns';
import { DocsContent } from '@/components/docs-content';
import { Examples } from '@/components/examples';
import { InstallCommand } from '@/components/install-command';

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeHtml(html: string) {
  return html.replace(/<[^>]*>/g, '').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity: string) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()] ?? match;
    const hex = entity[1] === 'x' || entity[1] === 'X';
    return String.fromCodePoint(Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10));
  });
}

// Preserve the original fenced commands in the Markdown served to agents, while
// giving interactive docs readers a shared package-manager preference.
function codeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(codeText).join('');
  if (isValidElement<{ children?: ReactNode; value?: unknown }>(node)) {
    // Static code in the content island is an Astro slot, whose `value` is its HTML.
    if (node.props.value != null) return decodeHtml(String(node.props.value));
    return codeText(node.props.children);
  }
  return '';
}

function DocsCodeBlock(props: ComponentProps<'pre'> & { 'data-language'?: string }) {
  const text = codeText(props.children).trim();
  if (/^bunx shadcn@latest(?: [^\n\r]+)?$/.test(text)) {
    return <InstallCommand command={text.slice('bunx '.length)} className="my-4" />;
  }
  return <defaultMdxComponents.pre {...props} title={props.title ?? props['data-language']} />;
}

// A wide table scrolls inside a region that keyboard users can reach.
function DocsTable(props: ComponentProps<'table'>) {
  return (
    // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region must be focusable so that it can be scrolled with the keyboard.
    <div className="shell-table not-prose" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    AgentsClients,
    AgentsReference,
    ApiReference,
    ApiSection,
    ComponentPreview,
    Examples,
    ScreenAnatomy,
    SpacingSpecimen,
    TokenSwatches,
    TypeSpecimen,
    ActionComparison,
    DialogComparison,
    FieldComparison,
    MotionSpecimen,
    StateMatrix,
    StateRow,
    pre: DocsCodeBlock,
    table: DocsTable,
    Tab,
    Tabs,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}

/**
 * The MDX components of the `@fumadocs/astro` content island. `wrapper` receives the props given to `<Content />` in
 * `src/pages/docs/[...slug].astro`.
 */
export default getMDXComponents({ wrapper: DocsContent });

import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { type ComponentProps, isValidElement, type ReactNode } from 'react';
import { ApiReference } from '@/components/api-reference';
import { ComponentPreview } from '@/components/component-preview';
import { ScreenAnatomy, SpacingSpecimen, TokenSwatches, TypeSpecimen } from '@/components/docs/guideline-foundations';
import {
  ActionComparison,
  DialogComparison,
  FieldComparison,
  MotionSpecimen,
  StateMatrix,
  StateRow,
} from '@/components/docs/guideline-patterns';
import { InstallCommand } from '@/components/install-command';

// Preserve the original fenced commands in the Markdown served to agents, while
// giving interactive docs readers a shared package-manager preference.
function codeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(codeText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return codeText(node.props.children);
  return '';
}

function DocsCodeBlock(props: ComponentProps<'pre'>) {
  const text = codeText(props.children).trim();
  if (/^bunx shadcn@latest(?: [^\n\r]+)?$/.test(text)) {
    return <InstallCommand command={text.slice('bunx '.length)} className="my-4" />;
  }
  return <defaultMdxComponents.pre {...props} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ApiReference,
    ComponentPreview,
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
    Tab,
    Tabs,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}

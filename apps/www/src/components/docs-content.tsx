'use client';

import { DocsBody } from 'fumadocs-ui/layouts/docs/page';
import { createContext, type ReactNode, useContext } from 'react';
import { SitePalette } from '@/components/site-palette';
import type { ApiPart } from '@/lib/api-reference';
import type { Palette } from '@/lib/presets';

/** A docs example, read and highlighted at build time. */
export interface PreviewData {
  /** Source with imports rewritten for a consumer project. */
  code: string;
  /** Attributes of the highlighted `<pre>`. */
  pre: { className?: string; style?: string; tabIndex?: number };
  /** Highlighted HTML inside `<code>`. */
  html: string;
}

export interface ApiData {
  parts: ApiPart[];
  /** The sentence about parts with no props to list. */
  plain: string;
}

/** Per-page data computed in `src/pages/docs/[...slug].astro` and passed to the MDX content island. */
export interface DocsContentProps {
  previews: Record<string, PreviewData>;
  api: Record<string, ApiData>;
  palettes: Palette[];
  className?: string;
}

const DocsContentContext = createContext<Omit<DocsContentProps, 'palettes' | 'className'> | null>(null);

/**
 * The `wrapper` of the MDX components: the root of the content island. It receives the props given to `<Content />`
 * and provides them to MDX components, since build-time data can't be read in the island.
 */
export function DocsContent({
  previews,
  api,
  palettes,
  className,
  children,
}: DocsContentProps & { children?: ReactNode }) {
  return (
    <DocsContentContext.Provider value={{ previews, api }}>
      <SitePalette palettes={palettes} applyStyles={false}>
        <DocsBody className={className}>{children}</DocsBody>
      </SitePalette>
    </DocsContentContext.Provider>
  );
}

export function useDocsContent() {
  const context = useContext(DocsContentContext);
  if (!context) throw new Error('useDocsContent requires DocsContent');
  return context;
}

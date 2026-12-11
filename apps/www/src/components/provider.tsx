'use client';

import { navigate } from 'astro:transitions/client';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import type { ReactNode } from 'react';
import SearchDialog from '@/components/search';

export interface ProviderProps {
  /** `Astro.url.pathname` */
  pathname: string;
  /** `Astro.params` */
  params: Record<string, string | undefined>;
  children?: ReactNode;
}

/** The Fumadocs root provider for an Astro island: framework adapter, theme and search. */
export function Provider({ pathname, params, children }: ProviderProps) {
  // Astro's file build includes .html. Fumadocs matches the public URL against the page tree.
  const route = pathname.replace(/(?:\/index)?\.html$/, '').replace(/\/$/, '') || '/';
  return (
    <RootProvider pathname={route} params={params} navigate={navigate} search={{ SearchDialog }}>
      {children}
    </RootProvider>
  );
}

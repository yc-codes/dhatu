import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { ReactNode } from 'react';
import { ShellHeader } from '@/components/docs/shell-header';
import { appName, gitConfig } from './shared';

const links = [
  { text: 'Docs', url: '/docs', section: '/docs' },
  { text: 'Components', url: '/docs/components/button', section: '/docs/components' },
  { text: 'Charts', url: '/docs/charts', section: '/docs/charts' },
  { text: 'Studio', url: '/workspace', section: '/workspace' },
  { text: 'Theme builder', url: '/create', section: '/create' },
  { text: 'For agents', url: '/docs/agents', section: '/docs/agents' },
];

export function baseOptions(drawerItem?: ReactNode) {
  const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
  const title = (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <span
        aria-hidden="true"
        className="size-6 shrink-0 bg-primary mask-[url('/dhatu-icon.svg')] mask-contain mask-no-repeat"
      />
      <span>{appName}</span>
    </span>
  );
  return {
    nav: {
      title,
      component: <ShellHeader brand={title} links={links} githubUrl={githubUrl} drawerItem={drawerItem} />,
    },
    links,
    githubUrl,
  } satisfies BaseLayoutProps;
}

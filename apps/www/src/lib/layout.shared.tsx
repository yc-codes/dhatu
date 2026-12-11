import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import type { ReactNode } from 'react';
import { ShellHeader } from '@/components/docs/shell-header';
import { appName, gitConfig } from './shared';

const links = [
  { text: 'Docs', url: '/docs', section: '/docs' },
  { text: 'Components', url: '/docs/components', section: '/docs/components' },
  { text: 'Charts', url: '/docs/charts', section: '/docs/charts' },
  { text: 'Studio', url: '/workspace', section: '/workspace' },
  { text: 'Theme builder', url: '/create', section: '/create' },
  { text: 'For agents', url: '/docs/agents', section: '/docs/agents' },
];

export function baseOptions(drawerItem?: ReactNode) {
  const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;
  return {
    nav: {
      title: appName,
      component: <ShellHeader links={links} githubUrl={githubUrl} drawerItem={drawerItem} />,
    },
    links,
    githubUrl,
  } satisfies BaseLayoutProps;
}

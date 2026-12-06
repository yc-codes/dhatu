import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="inline-grid size-6 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground"
          >
            ध
          </span>
          <span>{appName}</span>
        </span>
      ),
    },
    links: [
      { text: 'Docs', url: '/docs', active: 'nested-url' },
      { text: 'Components', url: '/docs/components/button', active: 'nested-url' },
      { text: 'Theme builder', url: '/create', active: 'url' },
      { text: 'For agents', url: '/docs/agents', active: 'url' },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}

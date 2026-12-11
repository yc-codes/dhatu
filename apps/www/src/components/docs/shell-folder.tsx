'use client';

import { usePathname } from 'fumadocs-core/framework';
import type { Folder } from 'fumadocs-core/page-tree';
import {
  SidebarFolder,
  SidebarFolderContent,
  SidebarFolderTrigger,
  SidebarItem,
} from 'fumadocs-ui/components/sidebar/base';
import { useTreePath } from 'fumadocs-ui/contexts/tree';
import { BookOpen, ChartSpline, Layers, Notebook } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

/** A folder's index is a normal link. The adjacent button only toggles the list. */
export function ShellFolder({ item, children }: { item: Folder; children: ReactNode }) {
  const path = useTreePath();
  const pathname = usePathname();
  const active = path.includes(item);
  const Icon = item.index
    ? item.index.url === '/docs/charts'
      ? ChartSpline
      : Layers
    : item.$ref
      ? Notebook
      : BookOpen;
  const label = (
    <>
      <Icon size={16} aria-hidden="true" />
      {item.name}
    </>
  );

  return (
    <SidebarFolder key={String(active)} active={active} className="shell-folder">
      <div className={cn(typeScale.label, 'shell-folder-heading', active && 'text-primary')}>
        {item.index ? (
          <>
            <SidebarItem href={item.index.url} active={pathname === item.index.url}>
              {label}
            </SidebarItem>
            <SidebarFolderTrigger aria-label={`Toggle ${item.index.url.split('/').at(-1)}`} />
          </>
        ) : (
          <SidebarFolderTrigger>{label}</SidebarFolderTrigger>
        )}
      </div>
      <SidebarFolderContent className="shell-folder-list">{children}</SidebarFolderContent>
    </SidebarFolder>
  );
}

import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { ShellContainer, ShellDrawerItem } from '@/components/docs/shell-container';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { nav } = baseOptions(<ShellDrawerItem />);
  const tree = source.getPageTree();
  return (
    <DocsLayout
      tree={{
        ...tree,
        children: tree.children.filter((node) => node.type !== 'separator' || node.name !== 'Components'),
      }}
      containerProps={{ className: 'shell-layout' }}
      nav={{ enabled: false, component: nav.component }}
      slots={{ container: ShellContainer }}
      sidebar={{ collapsible: true, className: 'shell-sidebar' }}
      searchToggle={{ enabled: false }}
      themeSwitch={{ enabled: false }}
    >
      {children}
    </DocsLayout>
  );
}

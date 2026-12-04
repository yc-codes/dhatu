import { Sidebar, SidebarGroup, SidebarLabel, SidebarLink } from '@/registry/dhatu/ui/sidebar';

export default function Demo() {
  return (
    <Sidebar aria-label="Library">
      <SidebarGroup>
        <SidebarLabel>Library</SidebarLabel>
        <SidebarLink href="/docs">Introduction</SidebarLink>
        <SidebarLink href="/docs/components/sidebar" aria-current="page">
          Sidebar
        </SidebarLink>
      </SidebarGroup>
    </Sidebar>
  );
}

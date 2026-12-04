import { Toolbar, ToolbarLink, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

export default function Demo() {
  return (
    <Toolbar aria-label="Documentation shortcuts">
      <ToolbarLink href="/docs">Overview</ToolbarLink>
      <ToolbarSeparator />
      <ToolbarLink href="/docs/installation">Installation</ToolbarLink>
    </Toolbar>
  );
}

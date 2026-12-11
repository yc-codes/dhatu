'use client';

import { useSidebar } from 'fumadocs-ui/components/sidebar/base';
import { useDocsLayout } from 'fumadocs-ui/layouts/docs';
import { Container } from 'fumadocs-ui/layouts/docs/slots/container';
import type { ComponentProps } from 'react';
import { MenuItem, MenuSeparator } from '@/registry/dhatu/ui/menu';

export function ShellContainer(props: ComponentProps<'div'>) {
  const {
    props: { nav },
  } = useDocsLayout();
  return (
    <>
      {nav?.component}
      <Container {...props} />
    </>
  );
}

export function ShellDrawerItem() {
  const { mode, setOpen } = useSidebar();
  if (mode !== 'drawer') return null;
  return (
    <>
      <MenuSeparator />
      <MenuItem onClick={() => setOpen(true)}>Browse documentation</MenuItem>
    </>
  );
}

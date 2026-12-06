import type { ReactNode } from 'react';
import { StudioShell } from '@/components/workspace/studio';

export default function Layout({ children }: { children: ReactNode }) {
  return <StudioShell>{children}</StudioShell>;
}

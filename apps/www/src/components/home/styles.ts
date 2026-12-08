// Shared by every homepage section so headings, intro copy and inline links keep one scale.
import { typography } from '@/registry/dhatu/lib/foundations';

export const eyebrow = 'font-mono text-xs text-muted-foreground';
export const sectionTitle = 'text-balance font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] tracking-tight';
export const body = `${typography.body} max-w-md text-pretty text-muted-foreground`;
export const textLink =
  'inline-flex w-fit items-center gap-2 rounded-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

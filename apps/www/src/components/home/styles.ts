// Shared by every homepage section so headings, intro copy, inline links and the space between
// sections keep one scale.
import { typography } from '@/registry/dhatu/lib/foundations';

/** A section is set apart by space alone: no rule above it. */
export const section = 'py-14 sm:py-20';
export const sectionHeader = 'mb-8 grid justify-items-start gap-3 sm:mb-10';
export const sectionTitle = 'text-balance font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] tracking-tight';
export const body = `${typography.body} max-w-md text-pretty text-muted-foreground`;
/** A filled panel with no border, the same surface the docs pages use. */
export const panel = 'shell-surface min-w-0 rounded-(--shell-radius)';
export const textLink =
  'inline-flex w-fit items-center gap-2 rounded-sm font-medium underline decoration-border underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

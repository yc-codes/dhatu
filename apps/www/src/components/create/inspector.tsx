import { X } from 'lucide-react';
import { PartSource } from '@/components/home/inspect-part';
import { InstallCommand } from '@/components/install-command';
import type { Palette, Preset } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';

// Resolve nested slots such as "card-title" to the installable registry item.
const names = Object.keys(import.meta.glob('../../../registry/dhatu/{ui,blocks}/*.tsx'))
  .map((path) => path.slice(path.lastIndexOf('/') + 1, -4))
  .sort((a, b) => b.length - a.length);

export function componentFor(slot: string) {
  if (slot === 'radio') return 'radio-group';
  return names.find((name) => slot === name || slot.startsWith(`${name}-`));
}

export type Selection = { part: string; slot: string; classes: string };
export function inspect(root: Element, select: (selection: Selection) => void) {
  let marked: Element | null = null;
  const clear = () => {
    marked?.removeAttribute('data-inspecting');
    marked = null;
  };
  function locate(event: Event) {
    const target = event.target as Element;
    const element = target.closest('[data-slot], a[class*="rounded"]');
    if (!element || !root.contains(element)) return;
    const slot = element.getAttribute('data-slot') ?? 'button';
    const part = componentFor(slot);
    if (!part) return;
    return { element, slot, part };
  }
  function hover(event: Event) {
    clear();
    marked = locate(event)?.element ?? null;
    marked?.setAttribute('data-inspecting', '');
  }
  function capture(event: Event) {
    const match = locate(event);
    if (!match) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.type !== 'click') return;
    const { element, part, slot } = match;
    const base = element.closest(`[data-slot="${part}"]`);
    select({ part, slot, classes: [element, base].map((node) => node?.getAttribute('class')).join(' ') });
  }
  const events = ['pointerdown', 'mousedown', 'click'];
  for (const type of events) root.addEventListener(type, capture, true);
  root.addEventListener('pointerover', hover, true);
  root.addEventListener('pointerleave', clear);
  return () => {
    clear();
    for (const type of events) root.removeEventListener(type, capture, true);
    root.removeEventListener('pointerover', hover, true);
    root.removeEventListener('pointerleave', clear);
  };
}

export const inspectionCss = '[data-inspecting]{outline:2px solid var(--ring);outline-offset:-2px;cursor:crosshair}';

export function Inspector({
  selection,
  palette,
  close,
}: {
  selection: Selection;
  palette: Palette;
  close: () => void;
}) {
  const { part, slot, classes } = selection;
  const tokens = new Map<string, keyof Preset>();
  for (const utility of classes.split(/\s+/)) {
    const name = utility.replace(/^(bg|border|text)-/, '').split('/')[0];
    if (Object.hasOwn(palette.light, name) && palette.light[name].startsWith('oklch(')) tokens.set(name, 'theme');
    if (utility.startsWith('rounded')) tokens.set('radius', 'radius');
    if (/^shadow-(xs|sm|md|lg|xl)$/.test(utility)) tokens.set(utility, 'shadow');
    if (/^(p[xytblrse]?|gap|h|w|size)-/.test(utility)) tokens.set('spacing', 'density');
    if (/^font-(normal|medium|semibold|bold)$/.test(utility)) tokens.set(`font-weight-${utility.slice(5)}`, 'weight');
    const colour = utility.match(/var\(--([\w-]+)\)/)?.[1];
    if (colour && palette.light[colour]?.startsWith('oklch(')) tokens.set(colour, 'theme');
    const role = utility.match(/--(dhatu-[\w-]+)\)/)?.[1];
    if (role && palette.light[role]?.endsWith('rem') && !role.endsWith('-leading')) tokens.set(role, 'scale');
  }
  tokens.set('font-sans', 'font');
  return (
    <section className="grid min-w-0 gap-2 border-b border-border p-4">
      <div className="flex items-center justify-between">
        <h3 className={typography.label}>{slot}</h3>
        <Button size="sm" variant="ghost" intent="neutral" aria-label="Close inspector" onClick={close}>
          <X />
        </Button>
      </div>
      <p className={cn(typography.caption, 'text-muted-foreground')}>Choose a token to edit it across the theme.</p>
      <div className="flex flex-wrap gap-1">
        {Array.from(tokens, ([token, key]) => (
          <Button
            key={token}
            variant="soft"
            size="sm"
            className={cn(typography.caption, 'h-7 px-2 font-mono')}
            onClick={() => {
              const control = document.getElementById(`control-${key}`);
              control?.scrollIntoView({ block: 'center' });
              control?.querySelector('h3')?.focus({ preventScroll: true });
            }}
          >
            {key === 'theme' && (
              <span
                className="size-3 rounded-full border border-border"
                style={{ backgroundColor: `var(--${token})` }}
              />
            )}
            --{token}
          </Button>
        ))}
      </div>
      <details className="min-w-0">
        <summary className={cn(typography.label, 'cursor-pointer py-1')}>Source & installation</summary>
        <div className="grid min-w-0 gap-2">
          <InstallCommand command={`shadcn@latest add @dhatu/${part}`} />
          <PartSource key={part} part={part} />
        </div>
      </details>
    </section>
  );
}

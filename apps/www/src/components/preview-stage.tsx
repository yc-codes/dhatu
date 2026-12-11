'use client';

import { Moon, RotateCcw, Sun } from 'lucide-react';
import { type CSSProperties, type ReactNode, useState, useSyncExternalStore } from 'react';
import { CopyAction } from '@/components/copy-action';
import { useSitePalette } from '@/components/site-palette';
import { presetOverrides } from '@/lib/presets';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

function subscribeTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

export function PreviewStage({
  code,
  highlightedCode,
  className,
  children,
}: {
  code: string;
  highlightedCode: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  const { palette, preset } = useSitePalette();
  const globalDark = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  );
  const [surface, setSurface] = useState<'light' | 'dark' | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const isDark = surface ? surface === 'dark' : globalDark;

  // The stage sets every token itself so that it can show the other colour mode, which means it
  // also has to repeat the radius and density the visitor chose.
  const values = {
    ...palette.light,
    ...(isDark ? palette.dark : {}),
    ...Object.fromEntries(presetOverrides(preset, palette)),
  };
  const vars = Object.fromEntries(Object.entries(values).map(([key, value]) => [`--${key}`, value])) as CSSProperties;

  return (
    <Tabs defaultValue="preview" className="shell-surface not-prose my-6 min-w-0 gap-1 rounded-(--shell-radius) p-1">
      <div className="flex min-w-0 items-center justify-between gap-1 px-1 pt-0.5">
        <TabsList
          variant="pill"
          aria-label="Example view"
          className="gap-0 bg-transparent p-0 *:data-[slot=tabs-indicator]:rounded-(--shell-radius-control)"
        >
          <TabsTab value="preview" className={cn(typeScale.caption, 'h-7 rounded-(--shell-radius-control) px-2')}>
            Preview
          </TabsTab>
          <TabsTab value="code" className={cn(typeScale.caption, 'h-7 rounded-(--shell-radius-control) px-2')}>
            Code
          </TabsTab>
        </TabsList>
        <div className="flex shrink-0 items-center gap-0.5">
          <Button
            size="sm"
            variant="ghost"
            intent="neutral"
            className={cn(typeScale.caption, 'gap-1 px-2')}
            onClick={() => setSurface(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Preview in light mode' : 'Preview in dark mode'}
          >
            {isDark ? <Sun /> : <Moon />}
            <span className="max-sm:sr-only">{isDark ? 'Light' : 'Dark'}</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            intent="neutral"
            className={cn(typeScale.caption, 'gap-1 px-2')}
            aria-label="Reset preview state"
            onClick={() => {
              setResetKey((prev) => prev + 1);
              setSurface(null);
            }}
          >
            <RotateCcw />
            <span className="max-sm:sr-only">Reset</span>
          </Button>
          <CopyAction value={code} compact />
        </div>
      </div>
      <TabsPanel value="preview" keepMounted className="rounded-(--shell-radius-inner)">
        <div
          key={resetKey}
          style={{ ...vars, colorScheme: isDark ? 'dark' : 'light' }}
          className={cn(
            'flex shell-stage min-h-56 min-w-0 items-center justify-center rounded-(--shell-radius-inner) bg-background p-4 text-foreground sm:p-6',
            isDark && 'dark',
            className,
          )}
        >
          {children}
        </div>
      </TabsPanel>
      <TabsPanel value="code" className="min-w-0 rounded-(--shell-radius-inner)">
        {highlightedCode}
      </TabsPanel>
    </Tabs>
  );
}

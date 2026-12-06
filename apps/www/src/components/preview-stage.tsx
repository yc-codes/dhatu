'use client';

import { Check, Copy, Moon, RotateCcw, Sun } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';

export function PreviewStage({ code, className, children }: { code: string; className?: string; children: ReactNode }) {
  const [surface, setSurface] = useState<'inherit' | 'light' | 'dark'>('inherit');
  const [copied, setCopied] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-end gap-1 border-b border-border bg-muted/40 px-3 py-1.5">
        <button
          type="button"
          onClick={() => setSurface((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          aria-label={surface === 'dark' ? 'Preview in light mode' : 'Preview in dark mode'}
          className="inline-flex h-7 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground transition-[color,background-color] duration-150 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
        >
          {surface === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          <span>{surface === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
        <button
          type="button"
          onClick={() => setResetKey((prev) => prev + 1)}
          aria-label="Reset preview state"
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground transition-[color,background-color] duration-150 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
        >
          <RotateCcw className="size-3.5" />
          <span>Reset</span>
        </button>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied code' : 'Copy code'}
          className="inline-flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground transition-[color,background-color] duration-150 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
        >
          {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <div
        key={resetKey}
        className={cn(
          'flex min-h-48 items-center justify-center bg-background p-6 text-foreground sm:p-10',
          surface === 'dark' && 'dark',
          surface === 'light' && 'light',
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

'use client';

import { Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';

export function CopyAction({
  value,
  label = 'Copy code',
  compact = false,
  text = 'Copy',
}: {
  value: string;
  label?: string;
  compact?: boolean;
  text?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('error');
    }
    timer.current = window.setTimeout(() => setStatus('idle'), 1800);
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      intent="neutral"
      className={cn(typeScale.caption, 'shrink-0 gap-1 px-2')}
      aria-label={label}
      onClick={copy}
    >
      <span className="relative size-4 shrink-0" aria-hidden="true">
        <Copy
          className={cn(
            'absolute inset-0 transition-[opacity,scale] duration-(--dhatu-duration) motion-reduce:transition-none',
            status === 'copied' ? 'scale-75 opacity-0' : 'scale-100 opacity-100',
          )}
        />
        <Check
          className={cn(
            'absolute inset-0 text-success transition-[opacity,scale] duration-(--dhatu-duration) motion-reduce:transition-none',
            status === 'copied' ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
          )}
        />
      </span>
      <span role="status" className={cn('min-w-10 text-start', compact && 'max-sm:sr-only')}>
        {status === 'copied' ? 'Copied' : status === 'error' ? 'Failed' : text}
      </span>
    </Button>
  );
}

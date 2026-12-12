'use client';

import { ArrowUpRight, CodeXml, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CopyAction } from '@/components/copy-action';
import { InstallCommand } from '@/components/install-command';
import { consumerSource } from '@/lib/consumer-source';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Button, buttonVariants } from '@/registry/dhatu/ui/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/dhatu/ui/dialog';

const parts = {
  'toggle-group': { title: 'Toggle Group', use: 'Selects one of the four print patterns.' },
  button: { title: 'Button', use: 'Applies an ink palette to the print and the site.' },
  slider: { title: 'Slider', use: 'Sets the number of layers in the print.' },
  switch: { title: 'Switch', use: 'Exchanges the ink and paper colours.' },
};

type Part = keyof typeof parts;

// Fetch the installable file only when its inspector is opened. The static home page and its
// hydration payload do not need the source of every control.
export function PartSource({ part }: { part: string }) {
  const [source, setSource] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/r/${part}.json`, {
          signal: controller.signal,
          cache: attempt ? 'reload' : 'default',
        });
        if (!response.ok) throw new Error('Registry item unavailable');
        const item = await response.json();
        const file = item.files.find(
          (file: { type: string }) => file.type === 'registry:ui' || file.type === 'registry:component',
        );
        if (typeof file?.content !== 'string') throw new Error('Source unavailable');
        if (!controller.signal.aborted) setSource(consumerSource(file.content));
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [part, attempt]);

  if (!source) {
    return (
      <p role="status" className={typeScale.bodySmall}>
        {failed ? (
          <>
            Source unavailable.{' '}
            <Button
              size="sm"
              variant="link"
              onClick={() => {
                setFailed(false);
                setAttempt(attempt + 1);
              }}
            >
              Retry
            </Button>
          </>
        ) : (
          'Loading source…'
        )}
      </p>
    );
  }
  return <SourceCode name={`${part}.tsx`} source={source} />;
}

export function SourceCode({ name, source }: { name: string; source: string }) {
  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-1 pb-2">
        <h3 className={cn(typeScale.label, 'me-auto wrap-anywhere font-mono')}>{name}</h3>
        {name.endsWith('.tsx') && (
          <a
            download={name}
            data-astro-reload
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(source)}`}
            className={cn(buttonVariants({ size: 'sm', variant: 'ghost', intent: 'neutral' }), 'size-8 p-0')}
            title={`Download ${name}`}
            aria-label={`Download ${name}`}
          >
            <Download />
          </a>
        )}
        <CopyAction value={source} label="Copy component source" />
      </div>
      <pre
        className={cn(
          typeScale.caption,
          'whitespace-pre-wrap wrap-anywhere rounded-md bg-muted p-4 font-mono leading-relaxed text-foreground',
        )}
      >
        <code>{source}</code>
      </pre>
    </div>
  );
}

export function InspectPart({ part }: { part: Part }) {
  const { title, use } = parts[part];
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="sm"
            intent="neutral"
            variant="ghost"
            className={cn(typeScale.caption, '-my-1 h-7 gap-1 rounded-sm px-1.5 font-mono text-primary')}
          />
        }
      >
        <CodeXml aria-hidden="true" className="size-3.5" /> {part}
      </DialogTrigger>
      <DialogPopup size="xl" className="gap-4 max-sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>{use}</DialogDescription>
          </DialogHeader>
          <DialogClose aria-label="Close inspector" render={<Button size="sm" variant="ghost" intent="neutral" />}>
            <X />
          </DialogClose>
        </div>
        <DialogBody className="py-1 max-sm:-mx-4 max-sm:px-4">
          <InstallCommand className="mb-3" command={`shadcn@latest add @dhatu/${part}`} />
          <PartSource part={part} />
        </DialogBody>
        <div className={cn(typeScale.bodySmall, 'flex flex-wrap justify-between gap-2')}>
          <a href="/docs/installation" className="press-link text-muted-foreground">
            Registry setup
          </a>
          <a href={`/docs/components/${part}`} className="press-link font-medium">
            {title} documentation <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
      </DialogPopup>
    </Dialog>
  );
}

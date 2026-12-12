import { ArrowUpRight, CodeXml, X } from 'lucide-react';
import { CopyAction } from '@/components/copy-action';
import { ExportTheme } from '@/components/create/export-theme';
import { PartSource, SourceCode } from '@/components/home/inspect-part';
import { formatInstallCommand, InstallCommand, usePackageManager } from '@/components/install-command';
import { usePreviewTheme } from '@/components/site-palette';
import { designLink, designPrompt } from '@/lib/design-export';
import { boardCode, installDesigns } from '@/lib/studio';
import type { Design } from '@/lib/studio-catalogue';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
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
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';

type ExportProps = { items: Design[]; board?: boolean };

export function DesignExport({ items, board = false }: ExportProps) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="sm"
            variant={board ? 'solid' : 'ghost'}
            intent={board ? 'primary' : 'neutral'}
            className={board ? undefined : cn(typography.caption, 'h-8 px-2')}
          />
        }
        aria-label={board ? 'Export board' : `Code for ${items[0].title}`}
      >
        <CodeXml />
        {board ? 'Export board' : 'Code'}
      </DialogTrigger>
      <DialogPopup size="xl" className="max-sm:gap-3 max-sm:p-4">
        <ExportContent items={items} board={board} />
      </DialogPopup>
    </Dialog>
  );
}

// Defer source requests and code generation until the user opens a dialog.
function ExportContent({ items, board = false }: ExportProps) {
  const { preset, palette } = usePreviewTheme();
  const manager = usePackageManager();
  const first = items[0];
  const command = installDesigns(items);
  const link = new URL(designLink(items, preset, board), window.location.origin).href;
  const prompt = designPrompt(items, preset, palette, formatInstallCommand(manager, command), board);

  const tabClass = 'max-sm:flex-1 max-sm:px-0 max-sm:text-(length:--dhatu-caption)';
  return (
    <>
      <DialogHeader className="flex-row items-start justify-between gap-2">
        <div className="grid gap-1">
          <DialogTitle>{board ? 'Export board' : first.title}</DialogTitle>
          <DialogDescription>
            {board
              ? `${items.length} ${items.length === 1 ? 'design' : 'designs'} · ${palette.label}`
              : first.description}
          </DialogDescription>
        </div>
        <DialogClose
          aria-label="Close export"
          render={<Button size="sm" variant="ghost" intent="neutral" className="size-8 p-0" />}
        >
          <X />
        </DialogClose>
      </DialogHeader>
      <Tabs defaultValue="install" className="min-h-0 gap-4">
        <TabsList aria-label="Export options" className="shrink-0 max-sm:gap-0">
          <TabsTab value="install" className={tabClass}>
            Install
          </TabsTab>
          <TabsTab value="source" className={tabClass}>
            {board ? 'Layout' : 'Source'}
          </TabsTab>
          <TabsTab value="theme" className={tabClass}>
            Theme
          </TabsTab>
          <TabsTab value="prompt" className={tabClass}>
            Prompt
          </TabsTab>
        </TabsList>
        <DialogBody className="max-sm:-mx-4 max-sm:px-4">
          <TabsPanel value="install" className="grid gap-4">
            <div className="grid min-w-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className={typography.label}>Add to your project</h3>
                <a
                  href="/docs/installation"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    typography.caption,
                    'inline-flex items-center gap-1 text-muted-foreground hover:underline',
                  )}
                >
                  Registry setup <ArrowUpRight className="size-3.5" />
                </a>
              </div>
              <InstallCommand command={command} className="[&_code]:whitespace-pre-wrap [&_code]:wrap-anywhere" />
            </div>
            {board ? (
              <p className={cn(typography.bodySmall, 'text-muted-foreground')}>
                Download studio-board.tsx from Layout to render the designs in this order. Use Theme to match the
                preview.
              </p>
            ) : (
              <SourceCode name="Usage" source={boardCode(items)} />
            )}
            {!board && (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className={typography.caption}>Includes</span>
                {first.components.map((id) => (
                  <a
                    key={id}
                    className={cn(typography.caption, 'rounded-md bg-muted px-2 py-1 font-mono hover:underline')}
                    href={
                      id === 'chart'
                        ? '/docs/charts'
                        : id === 'foundations'
                          ? '/docs/foundations'
                          : id === 'print-art'
                            ? '/r/print-art.json'
                            : `/docs/components/${id}`
                    }
                    target="_blank"
                    rel="noreferrer"
                  >
                    {id}
                  </a>
                ))}
              </div>
            )}
          </TabsPanel>
          <TabsPanel value="source">
            {board ? <SourceCode name="studio-board.tsx" source={boardCode(items)} /> : <PartSource part={first.id} />}
          </TabsPanel>
          <TabsPanel value="theme">
            <ExportTheme palette={palette} preset={preset} />
          </TabsPanel>
          <TabsPanel value="prompt">
            <pre
              className={cn(
                typography.caption,
                'whitespace-pre-wrap wrap-anywhere rounded-lg bg-muted p-4 font-mono leading-relaxed',
              )}
            >
              {prompt}
            </pre>
          </TabsPanel>
        </DialogBody>
      </Tabs>
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-1 border-t border-border pt-2">
        <CopyAction value={link} label={board ? 'Copy board link' : 'Copy design link'} text="Copy link" />
        <CopyAction value={prompt} label="Copy for AI" text="Copy for AI" />
      </div>
    </>
  );
}

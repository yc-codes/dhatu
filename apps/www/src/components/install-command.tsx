'use client';

import { Terminal } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { CopyAction } from '@/components/copy-action';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

const runners = { bun: 'bunx', pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx' } as const;
type Manager = keyof typeof runners;
const managers = Object.keys(runners) as Manager[];
const key = 'dhatu-package-manager';
const event = 'dhatu-package-manager-change';

let preference: Manager = 'bun';

function getManager(): Manager {
  try {
    const value = localStorage.getItem(key);
    if (value && Object.hasOwn(runners, value)) return value as Manager;
  } catch {
    // Keep a session preference when storage is unavailable.
  }
  return preference;
}

function subscribe(notify: () => void) {
  window.addEventListener(event, notify);
  window.addEventListener('storage', notify);
  return () => {
    window.removeEventListener(event, notify);
    window.removeEventListener('storage', notify);
  };
}

function setManager(manager: Manager) {
  preference = manager;
  try {
    localStorage.setItem(key, manager);
  } catch {
    // The current session still updates.
  }
  window.dispatchEvent(new Event(event));
}

export function usePackageManager() {
  return useSyncExternalStore(subscribe, getManager, () => 'bun' as Manager);
}

export function formatInstallCommand(manager: Manager, command: string) {
  return `${runners[manager]} ${command}`;
}

export function InstallCommand({
  command,
  className,
  terminal = false,
}: {
  command: string;
  className?: string;
  terminal?: boolean;
}) {
  const manager = usePackageManager();
  const value = formatInstallCommand(manager, command);
  return (
    <div
      className={cn(
        'shell-surface not-prose grid w-full min-w-0 overflow-hidden rounded-(--shell-radius-inner) p-1',
        className,
      )}
    >
      <fieldset className="flex min-w-0 flex-wrap gap-1">
        <legend className="sr-only">Package manager</legend>
        {managers.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={manager === item}
            onClick={() => setManager(item)}
            className={cn(
              typeScale.caption,
              'rounded-(--shell-radius-control) px-3 py-1 font-medium focus-visible:outline-2 focus-visible:outline-ring transition-colors duration-(--dhatu-duration) motion-reduce:transition-none',
              manager === item
                ? 'bg-background text-foreground shadow-xs'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {item}
          </button>
        ))}
      </fieldset>
      <div className="flex w-full min-w-0 items-center gap-1.5 py-1 ps-3">
        {terminal && <Terminal aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />}
        <code
          title={value}
          className={cn(
            typeScale.caption,
            'min-w-0 flex-1 overflow-x-auto whitespace-nowrap rounded-sm font-mono text-foreground max-sm:whitespace-pre-wrap max-sm:wrap-anywhere focus-visible:outline-2 focus-visible:outline-ring',
          )}
        >
          {value}
        </code>
        <CopyAction key={value} value={value} label="Copy install command" compact />
      </div>
    </div>
  );
}

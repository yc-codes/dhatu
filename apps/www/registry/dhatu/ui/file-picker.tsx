'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { type ChangeEvent, type ComponentProps, type DragEvent, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { typeScale } from '@/registry/dhatu/lib/foundations';

// Heights match Input and Button in `input` mode; `dropzone` renders a larger drag-and-drop target.
const filePickerVariants = cva(
  [
    'w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs',
    'transition-[border-color,background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
    'has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring',
    'has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]:focus-visible]:outline-destructive',
    'has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50',
  ],
  {
    variants: {
      variant: {
        input: 'flex h-(--file-picker-height) items-center overflow-hidden',
        dropzone:
          'grid cursor-pointer justify-items-center gap-1.5 border-dashed p-(--file-picker-padding) text-center hover:not-disabled:border-foreground/30 hover:not-disabled:bg-muted/40 data-dragging:border-primary data-dragging:bg-primary/5',
      },
      size: {
        sm: ['[--file-picker-height:--spacing(8)] [--file-picker-padding:--spacing(4)]', typeScale.bodySmall],
        md: ['[--file-picker-height:--spacing(9)] [--file-picker-padding:--spacing(6)]', typeScale.bodySmall],
        lg: ['[--file-picker-height:--spacing(11)] [--file-picker-padding:--spacing(8)]', typeScale.body],
      },
    },
    defaultVariants: {
      variant: 'input',
      size: 'md',
    },
  },
);

const triggerPadding = {
  sm: `px-2.5 ${typeScale.label}`,
  md: `px-3 ${typeScale.label}`,
  lg: `px-4 ${typeScale.body}`,
} as const;

function matchesAccept(file: File, accept?: string): boolean {
  const patterns = accept
    ?.split(',')
    .map((pattern) => pattern.trim().toLowerCase())
    .filter(Boolean);
  if (!patterns?.length) return true;
  const mime = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return patterns.some((pattern) =>
    pattern.startsWith('.')
      ? name.endsWith(pattern)
      : pattern.endsWith('/*')
        ? mime.startsWith(pattern.slice(0, -1))
        : mime === pattern,
  );
}

function fileKey(file: File): string {
  return JSON.stringify([file.name, file.size, file.lastModified, file.type]);
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`;
  const mb = kb / 1024;
  return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
}

type FilePickerProps = Omit<ComponentProps<'input'>, 'type' | 'size'> &
  VariantProps<typeof filePickerVariants> & {
    /** Label for the browse trigger button. */
    browseLabel?: string;
    /** Text shown when no file is selected. */
    placeholder?: string;
    /** Accessible label for removing a selected file. */
    removeLabel?: string;
    /** Fires with the current list of selected files when files are added or removed. */
    onFilesChange?: (files: File[]) => void;
  };

function FilePicker({
  className,
  variant = 'input',
  size = 'md',
  browseLabel = 'Choose file',
  placeholder,
  removeLabel = 'Remove file',
  multiple,
  accept,
  disabled,
  onChange,
  onFilesChange,
  'aria-label': ariaLabel,
  ...props
}: FilePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);
  const resolvedVariant = variant ?? 'input';
  const resolvedSize = size ?? 'md';

  function syncInputFiles(nextFiles: File[]) {
    const node = inputRef.current;
    if (!node || typeof DataTransfer === 'undefined') return;
    const transfer = new DataTransfer();
    for (const file of nextFiles) transfer.items.add(file);
    node.files = transfer.files;
    node.dispatchEvent(new Event('input', { bubbles: true }));
    node.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const next = Array.from(event.target.files ?? []);
    setFiles(next);
    onFilesChange?.(next);
    onChange?.(event);
  }

  function handleDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = Array.from(event.dataTransfer.files ?? []).filter((file) => matchesAccept(file, accept));
    if (dropped.length === 0) return;
    const next = multiple ? [...files, ...dropped] : [dropped[0]];
    syncInputFiles(next);
  }

  function removeFile(index: number) {
    const next = files.filter((_, i) => i !== index);
    syncInputFiles(next);
  }

  const occurrences = new Map<string, number>();
  const summary =
    files.length === 0
      ? (placeholder ?? (multiple ? 'No files selected' : 'No file selected'))
      : files.length === 1
        ? files[0].name
        : `${files.length} files selected`;

  return (
    <div data-slot="file-picker-root" className="grid w-full min-w-0 gap-2">
      <div
        data-slot={resolvedVariant === 'input' ? 'file-picker' : 'file-picker-wrapper'}
        className={cn(
          resolvedVariant === 'input' ? filePickerVariants({ variant: 'input', size: resolvedSize }) : 'relative',
          resolvedVariant === 'input' && className,
        )}
      >
        <input
          ref={inputRef}
          data-slot="file-picker-input"
          {...props}
          type="file"
          multiple={multiple}
          accept={accept}
          disabled={disabled}
          aria-label={ariaLabel}
          onChange={handleChange}
          className="sr-only peer"
        />

        {resolvedVariant === 'dropzone' ? (
          <button
            type="button"
            data-slot="file-picker"
            data-dragging={dragging || undefined}
            tabIndex={-1}
            disabled={disabled}
            onDragOver={(event) => {
              if (disabled) return;
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={(event) => {
              if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
                setDragging(false);
            }}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={cn(
              filePickerVariants({ variant: 'dropzone', size: resolvedSize }),
              'peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-1 peer-focus-visible:outline-ring',
              'peer-aria-invalid:border-destructive peer-aria-invalid:peer-focus-visible:outline-destructive',
              'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
              className,
            )}
          >
            <span className="pointer-events-none grid size-10 place-items-center rounded-lg bg-muted text-muted-foreground">
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
            </span>
            <span className="pointer-events-none font-medium">
              {placeholder ?? (multiple ? 'Drop files here or click to browse' : 'Drop a file here or click to browse')}
            </span>
            {accept && (
              <span className={cn(typeScale.caption, 'pointer-events-none text-muted-foreground')}>
                Accepted: {accept}
              </span>
            )}
          </button>
        ) : (
          <>
            <button
              type="button"
              data-slot="file-picker-trigger"
              tabIndex={-1}
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className={cn(
                'inline-flex h-full shrink-0 cursor-pointer items-center gap-1.5 border-e border-input bg-muted font-medium text-foreground',
                'transition-[background-color] duration-(--dhatu-duration) ease-out motion-reduce:transition-none',
                'hover:not-disabled:bg-accent disabled:cursor-not-allowed',
                triggerPadding[resolvedSize],
              )}
            >
              <svg
                aria-hidden="true"
                className="size-4 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" x2="12" y1="3" y2="15" />
              </svg>
              {browseLabel}
            </button>
            <button
              type="button"
              tabIndex={-1}
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
              className={cn(
                'min-w-0 flex-1 cursor-pointer truncate px-3 text-start disabled:cursor-not-allowed',
                files.length === 0 ? 'text-muted-foreground' : 'text-foreground',
              )}
            >
              {summary}
            </button>
            {files.length > 0 && (
              <button
                type="button"
                data-slot="file-picker-clear"
                disabled={disabled}
                aria-label="Clear selected files"
                onClick={() => syncInputFiles([])}
                className="me-1.5 inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground transition-[color,background-color] duration-(--dhatu-duration) ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
              >
                <svg
                  aria-hidden="true"
                  className="size-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>

      {files.length > 0 && (resolvedVariant === 'dropzone' || files.length > 1) && (
        <ul data-slot="file-picker-list" className="grid gap-1.5">
          {files.map((file, index) => {
            const key = fileKey(file);
            const occurrence = occurrences.get(key) ?? 0;
            occurrences.set(key, occurrence + 1);
            return (
              <li
                key={`${key}-${occurrence}`}
                data-slot="file-picker-item"
                className={cn(
                  typeScale.bodySmall,
                  'flex items-center justify-between gap-2 rounded-md border border-border bg-muted/40 px-3 py-1.5',
                )}
              >
                <span className="min-w-0 truncate font-medium">{file.name}</span>
                <span className={cn(typeScale.caption, 'ms-auto shrink-0 text-muted-foreground tabular-nums')}>
                  {formatBytes(file.size)}
                </span>
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={`${removeLabel} ${file.name}`}
                  onClick={() => removeFile(index)}
                  className="inline-grid size-6 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground transition-[color,background-color] duration-(--dhatu-duration) ease-out hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                  <svg
                    aria-hidden="true"
                    className="size-3.5"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="m4 4 8 8m0-8-8 8" strokeLinecap="round" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export { FilePicker, type FilePickerProps, filePickerVariants };

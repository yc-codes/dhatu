'use client';
import { useId } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';

export default function FilePickerDemo() {
  const id = useId();
  return (
    <div className={cn(typography.bodySmall, 'grid w-full max-w-sm gap-2')}>
      <label htmlFor={id} className="font-medium">
        Attach documents
      </label>
      <FilePicker id={id} multiple accept=".pdf,.txt" />
    </div>
  );
}

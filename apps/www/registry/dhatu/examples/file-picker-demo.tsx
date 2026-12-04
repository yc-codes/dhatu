'use client';
import { useId } from 'react';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';

export default function FilePickerDemo() {
  const id = useId();
  return (
    <div className="grid w-full max-w-sm gap-2 text-sm">
      <label htmlFor={id} className="font-medium">
        Attach documents
      </label>
      <FilePicker id={id} multiple accept=".pdf,.txt" />
    </div>
  );
}

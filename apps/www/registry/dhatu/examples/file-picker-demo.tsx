'use client';
import { useId } from 'react';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';

export default function Demo() {
  const id = useId();
  return (
    <div className="grid gap-2 text-sm">
      <label htmlFor={id}>Attach documents</label>
      <FilePicker id={id} multiple accept=".pdf,.txt" />
    </div>
  );
}

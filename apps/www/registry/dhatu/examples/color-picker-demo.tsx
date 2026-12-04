'use client';
import { useId } from 'react';
import { ColorPicker } from '@/registry/dhatu/ui/color-picker';

export default function ColorPickerDemo() {
  const id = useId();
  return (
    <div className="flex items-center gap-3 text-sm">
      <label htmlFor={id}>Calendar color</label>
      <ColorPicker id={id} defaultValue="#5b5bd6" />
    </div>
  );
}

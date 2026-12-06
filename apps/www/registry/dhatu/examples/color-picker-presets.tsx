'use client';

import { useState } from 'react';
import { ColorPicker } from '@/registry/dhatu/ui/color-picker';

const swatches = ['#5b5bd6', '#2563eb', '#059669', '#d97706', '#e11d48', '#475569'];

export default function ColorPickerPresets() {
  const [color, setColor] = useState('#5b5bd6');
  return (
    <div className="grid gap-2 text-sm">
      <span className="font-medium">Label color</span>
      <ColorPicker aria-label="Label color" value={color} onValueChange={setColor} presets={swatches} />
    </div>
  );
}

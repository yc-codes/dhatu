'use client';

import { useId } from 'react';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';

export default function FilePickerDropzone() {
  const id = useId();
  return (
    <div className="grid w-full max-w-md gap-2 text-sm">
      <label htmlFor={id} className="font-medium">
        Upload attachments
      </label>
      <FilePicker id={id} variant="dropzone" multiple accept=".pdf,.png,.jpg" />
    </div>
  );
}

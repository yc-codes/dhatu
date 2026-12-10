'use client';

import { useEffect, useId, useState } from 'react';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { FilePicker } from '@/registry/dhatu/ui/file-picker';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';

type Upload = { id: string; file: File; percent: number; failOnce: boolean; failed: boolean };

export default function FilePickerUploadQueue() {
  const id = useId();
  const [uploads, setUploads] = useState<Upload[]>([]);
  const active = uploads.some((row) => !row.failed && row.percent < 100);

  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => {
      setUploads((rows) =>
        rows.map((row) => {
          if (row.failed || row.percent === 100) return row;
          if (row.failOnce && row.percent === 50) return { ...row, failed: true };
          return { ...row, percent: row.percent + 25 };
        }),
      );
    }, 450);
    return () => window.clearInterval(timer);
  }, [active]);

  function syncFiles(files: File[]) {
    const next = files.map((file, index) => ({
      file,
      id: crypto.randomUUID(),
      percent: 0,
      failOnce: index === 0,
      failed: false,
    }));
    setUploads((rows) => {
      const remaining = [...rows];
      return next.map((row) => {
        const index = remaining.findIndex((item) => item.file === row.file);
        return index < 0 ? row : remaining.splice(index, 1)[0];
      });
    });
  }

  return (
    <div className="grid w-full max-w-md gap-form-gap">
      <label className={typography.label} htmlFor={id}>
        Files to upload
      </label>
      <FilePicker id={id} multiple onFilesChange={syncFiles} />
      {uploads.map((row) => (
        <div key={row.id} className="grid gap-2">
          <Progress value={row.percent} intent={row.failed ? 'destructive' : 'primary'}>
            <ProgressLabel>{row.file.name}</ProgressLabel>
            <ProgressValue />
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <span role="status" className={typography.caption}>
            {row.failed ? 'Upload failed' : row.percent === 100 ? 'Upload complete' : 'Uploading'}
          </span>
          {row.failed && (
            <Button
              className="justify-self-start"
              variant="outline"
              size="sm"
              aria-label={`Retry uploading ${row.file.name}`}
              onClick={() =>
                setUploads((rows) =>
                  rows.map((item) =>
                    item.id === row.id ? { ...item, percent: 0, failed: false, failOnce: false } : item,
                  ),
                )
              }
            >
              Retry
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}

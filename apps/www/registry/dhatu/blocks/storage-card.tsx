'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Card } from '@/registry/dhatu/ui/card';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
export default function StorageCard() {
  const [cleared, setCleared] = useState(false);
  return (
    <Card data-slot="storage-card" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <h2 className={cn(typography.body, 'font-semibold')}>Cloud storage</h2>
      <Progress value={cleared ? 45 : 78}>
        <ProgressLabel>{cleared ? 45 : 78} GB of 100 GB</ProgressLabel>
        <ProgressValue />
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      <div className={row}>
        <span className={quiet}>{cleared ? '33 GB freed' : '33 GB in trash'}</span>
        <Button variant="outline" size="sm" onClick={() => setCleared(!cleared)}>
          {cleared ? 'Undo' : 'Clear trash'}
        </Button>
      </div>
    </Card>
  );
}

'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Card } from '@/registry/dhatu/ui/card';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack } from '@/registry/dhatu/ui/progress';

const row = 'flex flex-wrap items-center justify-between gap-2';
export default function LaunchChecklist() {
  const tasks = ['Choose a cover', 'Review typography', 'Check colour contrast', 'Publish the collection'];
  const [done, setDone] = useState(tasks.slice(0, 2));
  return (
    <Card data-slot="launch-checklist" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>Launch checklist</h2>
        <Badge intent={done.length === tasks.length ? 'success' : 'neutral'}>
          {done.length} / {tasks.length}
        </Badge>
      </div>
      <Progress value={(done.length * 100) / tasks.length}>
        <ProgressLabel className="sr-only">Launch progress</ProgressLabel>
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </Progress>
      {tasks.map((task) => (
        <label key={task} className="flex cursor-pointer items-center gap-3">
          <Checkbox
            checked={done.includes(task)}
            onCheckedChange={(value) => setDone(value ? [...done, task] : done.filter((item) => item !== task))}
          />
          <span className={cn(done.includes(task) && 'text-muted-foreground line-through')}>{task}</span>
        </label>
      ))}
    </Card>
  );
}

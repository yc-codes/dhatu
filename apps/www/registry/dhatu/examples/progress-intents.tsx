import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';

const tasks = [
  { intent: 'primary', label: 'Importing records', value: 65 },
  { intent: 'neutral', label: 'Uploading 3 of 8 scans', value: 38 },
  { intent: 'success', label: 'Profile complete', value: 100 },
  { intent: 'warning', label: 'Monthly SMS allowance', value: 82 },
  { intent: 'destructive', label: 'Storage almost full', value: 96 },
] as const;

export default function ProgressIntents() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {tasks.map((task) => (
        <Progress key={task.intent} intent={task.intent} value={task.value}>
          <ProgressLabel>{task.label}</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      ))}
    </div>
  );
}

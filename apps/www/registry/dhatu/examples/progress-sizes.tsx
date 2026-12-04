import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from '@/registry/dhatu/ui/progress';

const sizes = [
  { size: 'sm', label: 'Onboarding checklist', value: 30 },
  { size: 'md', label: 'Importing records', value: 55 },
  { size: 'lg', label: 'Year-end backup', value: 80 },
] as const;

export default function ProgressSizes() {
  return (
    <div className="grid w-full max-w-sm gap-5">
      {sizes.map((item) => (
        <Progress key={item.size} size={item.size} value={item.value}>
          <ProgressLabel>{item.label}</ProgressLabel>
          <ProgressValue />
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      ))}
    </div>
  );
}

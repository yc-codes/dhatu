import { CircleCheck, TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';

export default function AlertIcon() {
  return (
    <div className="grid w-full max-w-md gap-3">
      <Alert intent="success">
        <CircleCheck />
        <AlertTitle>Import finished</AlertTitle>
        <AlertDescription>1,204 patient records were added. 3 duplicates were skipped.</AlertDescription>
      </Alert>
      <Alert intent="warning" variant="outline">
        <TriangleAlert />
        <AlertTitle>Dr. Okafor is double-booked at 14:00 on Thursday</AlertTitle>
      </Alert>
    </div>
  );
}

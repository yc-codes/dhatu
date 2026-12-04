import { Button } from '@/registry/dhatu/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';

export default function CardDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Next appointment</CardTitle>
        <CardDescription>Thursday 12 December, 09:30</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">
        Consultation with Dr. Okafor in room 4. Please arrive ten minutes early.
      </CardContent>
      <CardFooter>
        <Button size="sm">Reschedule</Button>
        <Button size="sm" variant="ghost" intent="neutral">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  );
}

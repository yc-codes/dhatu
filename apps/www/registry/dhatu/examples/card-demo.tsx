import { Card, CardContent, CardHeader } from '@/registry/dhatu/ui/card';

export default function Demo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="font-medium">Next appointment</h3>
      </CardHeader>
      <CardContent>09:30 · Consultation</CardContent>
    </Card>
  );
}

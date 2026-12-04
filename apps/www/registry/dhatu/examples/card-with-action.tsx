import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';

export default function CardWithAction() {
  return (
    <div className="grid w-full max-w-sm gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Team members</CardTitle>
          <CardDescription>8 of 10 seats in use</CardDescription>
          <CardAction>
            <Button size="sm" variant="outline" intent="neutral">
              Invite
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent className="text-sm">Avery Reed, Maya Chen and 6 others can manage appointments.</CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Invoice INV-2041</CardTitle>
          <CardDescription>Issued on 2 December to Maya Chen</CardDescription>
          <CardAction>
            <Badge intent="success">Paid</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="text-sm">Consultation and two follow-up visits.</CardContent>
      </Card>
    </div>
  );
}

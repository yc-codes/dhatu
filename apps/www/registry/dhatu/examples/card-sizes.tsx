import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';

const sizes = ['sm', 'md', 'lg'] as const;

export default function CardSizes() {
  return (
    <div className="grid w-full items-start gap-4 sm:grid-cols-3">
      {sizes.map((size) => (
        <Card key={size} size={size}>
          <CardHeader>
            <CardTitle>Team plan</CardTitle>
            <CardDescription>Renews on 7 December</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">8 of 10 seats in use</CardContent>
        </Card>
      ))}
    </div>
  );
}

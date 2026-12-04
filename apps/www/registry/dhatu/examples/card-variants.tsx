import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/dhatu/ui/card';

const cards = [
  { variant: 'outline', description: 'A border and a hairline shadow. The default.' },
  { variant: 'elevated', description: 'No border and a larger shadow, for a card that floats.' },
  { variant: 'soft', description: 'A muted fill with no border, for a quieter group.' },
  { variant: 'ghost', description: 'No chrome. Keeps the padding and the parts.' },
] as const;

export default function CardVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-2">
      {cards.map((card) => (
        <Card key={card.variant} variant={card.variant}>
          <CardHeader>
            <CardTitle className="capitalize">{card.variant}</CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardHeader>
          <CardContent className="text-sm">3 invoices due this week</CardContent>
        </Card>
      ))}
    </div>
  );
}

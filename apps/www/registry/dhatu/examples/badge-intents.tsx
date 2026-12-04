import { Badge } from '@/registry/dhatu/ui/badge';

const variants = ['solid', 'soft', 'outline'] as const;
const intents = ['neutral', 'primary', 'destructive', 'success', 'warning'] as const;

export default function BadgeIntents() {
  return (
    <div className="grid grid-cols-3 justify-items-start gap-3 sm:grid-cols-5">
      {variants.map((variant) =>
        intents.map((intent) => (
          <Badge key={`${variant}-${intent}`} variant={variant} intent={intent} className="capitalize">
            {intent}
          </Badge>
        )),
      )}
    </div>
  );
}

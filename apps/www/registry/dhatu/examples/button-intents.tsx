import { Button } from '@/registry/dhatu/ui/button';

const intents = ['primary', 'neutral', 'destructive', 'success'] as const;
const variants = ['solid', 'soft', 'outline', 'ghost'] as const;

export default function ButtonIntents() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {variants.map((variant) =>
        intents.map((intent) => (
          <Button key={`${variant}-${intent}`} variant={variant} intent={intent} className="capitalize">
            {intent}
          </Button>
        )),
      )}
    </div>
  );
}

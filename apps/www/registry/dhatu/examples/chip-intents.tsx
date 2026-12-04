import { X } from 'lucide-react';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';

const variants = ['outline', 'soft', 'solid'] as const;
const intents = ['neutral', 'primary', 'destructive', 'success', 'warning'] as const;

export default function ChipIntents() {
  return (
    <div className="grid grid-cols-3 justify-items-start gap-3 sm:grid-cols-5">
      {variants.map((variant) =>
        intents.map((intent) => (
          <Chip key={`${variant}-${intent}`} variant={variant} intent={intent} className="capitalize">
            {intent}
            <ChipRemove aria-label={`Remove ${variant} ${intent} chip`}>
              <X />
            </ChipRemove>
          </Chip>
        )),
      )}
    </div>
  );
}

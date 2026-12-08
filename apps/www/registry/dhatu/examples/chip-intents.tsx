import { X } from 'lucide-react';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';

const variants = ['outline', 'soft', 'solid'] as const;
const intents = ['neutral', 'primary', 'destructive', 'success', 'warning'] as const;

export default function ChipIntents() {
  return (
    <div className="flex flex-col gap-3">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-wrap gap-3">
          {intents.map((intent) => (
            <Chip key={intent} variant={variant} intent={intent} className="capitalize">
              {intent}
              <ChipRemove aria-label={`Remove ${variant} ${intent} chip`}>
                <X />
              </ChipRemove>
            </Chip>
          ))}
        </div>
      ))}
    </div>
  );
}

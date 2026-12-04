import { X } from 'lucide-react';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';

const variants = ['outline', 'soft', 'solid'] as const;

export default function ChipVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Chip key={variant} variant={variant} className="capitalize">
          {variant}
          <ChipRemove aria-label={`Remove ${variant} chip`}>
            <X />
          </ChipRemove>
        </Chip>
      ))}
    </div>
  );
}

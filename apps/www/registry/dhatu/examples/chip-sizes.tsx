import { X } from 'lucide-react';
import { Chip, ChipRemove } from '@/registry/dhatu/ui/chip';

export default function ChipSizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Chip size="sm">
        Follow-up
        <ChipRemove aria-label="Remove Follow-up tag">
          <X />
        </ChipRemove>
      </Chip>
      <Chip size="md">
        Follow-up
        <ChipRemove aria-label="Remove Follow-up tag">
          <X />
        </ChipRemove>
      </Chip>
      <Chip size="sm" variant="soft" intent="primary">
        New patient
      </Chip>
      <Chip size="md" variant="soft" intent="primary">
        New patient
      </Chip>
    </div>
  );
}

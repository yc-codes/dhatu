import { Button } from '@/registry/dhatu/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';

const variants = ['solid', 'outline'] as const;

export default function TooltipVariants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Tooltip key={variant}>
          <TooltipTrigger render={<Button variant="outline" intent="neutral" className="capitalize" />}>
            {variant}
          </TooltipTrigger>
          <TooltipPopup variant={variant}>Invoice due in 14 days</TooltipPopup>
        </Tooltip>
      ))}
    </div>
  );
}

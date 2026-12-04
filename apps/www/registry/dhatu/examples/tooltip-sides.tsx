import { Button } from '@/registry/dhatu/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';

const sides = ['top', 'right', 'bottom', 'left'] as const;

export default function TooltipSides() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {sides.map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger render={<Button variant="outline" intent="neutral" className="capitalize" />}>
            {side}
          </TooltipTrigger>
          <TooltipPopup side={side}>Shown on the {side}</TooltipPopup>
        </Tooltip>
      ))}
    </div>
  );
}

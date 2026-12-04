import { Copy } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="outline" intent="neutral" className="w-9 px-0" aria-label="Copy booking link" />}
      >
        <Copy />
      </TooltipTrigger>
      <TooltipPopup>Copy booking link</TooltipPopup>
    </Tooltip>
  );
}

import { Bold, Italic, Underline } from 'lucide-react';
import { Button } from '@/registry/dhatu/ui/button';
import { Tooltip, TooltipPopup, TooltipProvider, TooltipTrigger } from '@/registry/dhatu/ui/tooltip';

const tools = [
  { label: 'Bold', icon: Bold },
  { label: 'Italic', icon: Italic },
  { label: 'Underline', icon: Underline },
];

export default function TooltipGroup() {
  return (
    <TooltipProvider>
      <div className="flex items-center gap-1">
        {tools.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger
              render={<Button variant="ghost" intent="neutral" className="w-9 px-0" aria-label={tool.label} />}
            >
              <tool.icon />
            </TooltipTrigger>
            <TooltipPopup>{tool.label}</TooltipPopup>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

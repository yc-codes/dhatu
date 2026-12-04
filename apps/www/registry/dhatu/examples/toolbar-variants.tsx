import { Archive, Flag, Reply } from 'lucide-react';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

const variants = ['outline', 'ghost'] as const;

export default function ToolbarVariants() {
  return (
    <div className="grid justify-items-center gap-4">
      {variants.map((variant) => (
        <Toolbar key={variant} variant={variant} aria-label={`Message actions, ${variant}`}>
          <ToolbarButton>
            <Reply />
            Reply
          </ToolbarButton>
          <ToolbarButton>
            <Archive />
            Archive
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton aria-label="Flag message">
            <Flag />
          </ToolbarButton>
        </Toolbar>
      ))}
    </div>
  );
}

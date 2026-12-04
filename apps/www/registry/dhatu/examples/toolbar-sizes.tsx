import { CalendarPlus, Filter } from 'lucide-react';
import { Toolbar, ToolbarButton, ToolbarLink, ToolbarSeparator } from '@/registry/dhatu/ui/toolbar';

const sizes = ['sm', 'md', 'lg'] as const;

export default function ToolbarSizes() {
  return (
    <div className="grid justify-items-center gap-4">
      {sizes.map((size) => (
        <Toolbar key={size} size={size} aria-label={`Schedule actions, ${size}`}>
          <ToolbarButton>
            <CalendarPlus />
            New appointment
          </ToolbarButton>
          <ToolbarButton>
            <Filter />
            Filter
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarLink href="/schedule/week">Week view</ToolbarLink>
        </Toolbar>
      ))}
    </div>
  );
}

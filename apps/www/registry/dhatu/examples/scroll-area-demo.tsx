import { ScrollArea } from '@/registry/dhatu/ui/scroll-area';

export default function ScrollAreaDemo() {
  return (
    <ScrollArea aria-label="Time zones" className="h-24 w-48 rounded-md border border-border p-2">
      <ul>
        {['Tokyo', 'Singapore', 'Kolkata', 'London', 'New York', 'Chicago', 'Denver', 'Los Angeles'].map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
    </ScrollArea>
  );
}

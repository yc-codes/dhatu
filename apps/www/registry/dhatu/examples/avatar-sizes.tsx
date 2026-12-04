import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';

const sizes = ['sm', 'md', 'lg', 'xl'] as const;

export default function AvatarSizes() {
  return (
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Avatar key={size} size={size} role="img" aria-label="Avery Reed">
          <AvatarFallback>AR</AvatarFallback>
        </Avatar>
      ))}
    </div>
  );
}

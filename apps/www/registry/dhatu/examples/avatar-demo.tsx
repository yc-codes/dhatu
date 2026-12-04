import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar aria-hidden="true">
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <span>Avery Reed</span>
    </div>
  );
}

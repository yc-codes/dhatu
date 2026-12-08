import { Building2, UserRound, UsersRound } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';

export default function AvatarIcons() {
  return (
    <div className="flex items-center gap-4">
      <Avatar role="img" aria-label="Guest user">
        <AvatarFallback>
          <UserRound className="size-5" aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
      <Avatar shape="square" role="img" aria-label="Design team">
        <AvatarFallback>
          <UsersRound className="size-5" aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
      <Avatar shape="square" role="img" aria-label="Organisation">
        <AvatarFallback>
          <Building2 className="size-5" aria-hidden="true" />
        </AvatarFallback>
      </Avatar>
    </div>
  );
}

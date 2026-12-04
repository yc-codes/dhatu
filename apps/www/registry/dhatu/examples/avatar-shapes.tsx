import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';

export default function AvatarShapes() {
  return (
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar shape="circle" size="lg" aria-hidden="true">
          <AvatarFallback>MC</AvatarFallback>
        </Avatar>
        <div className="grid text-sm">
          <span className="font-medium">Maya Chen</span>
          <span className="text-muted-foreground">Patient</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Avatar shape="square" size="lg" aria-hidden="true">
          <AvatarFallback>NC</AvatarFallback>
        </Avatar>
        <div className="grid text-sm">
          <span className="font-medium">Northside Clinic</span>
          <span className="text-muted-foreground">Organisation</span>
        </div>
      </div>
    </div>
  );
}

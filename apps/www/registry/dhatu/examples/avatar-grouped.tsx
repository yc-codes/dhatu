import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/dhatu/ui/avatar';

const team = [
  { name: 'Avery Reed', initials: 'AR' },
  { name: 'Maya Chen', initials: 'MC' },
  { name: 'Tunde Okafor', initials: 'TO' },
];

export default function AvatarGrouped() {
  return (
    <div className="flex items-center gap-3">
      <AvatarGroup role="group" aria-label="Care team">
        {team.map((person) => (
          <Avatar key={person.name} role="img" aria-label={person.name}>
            <AvatarFallback>{person.initials}</AvatarFallback>
          </Avatar>
        ))}
        <Avatar role="img" aria-label="4 more people">
          <AvatarFallback>+4</AvatarFallback>
        </Avatar>
      </AvatarGroup>
      <span className="text-sm text-muted-foreground">7 people on the care team</span>
    </div>
  );
}

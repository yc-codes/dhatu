'use client';

import { type ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';
import { Card } from '@/registry/dhatu/ui/card';
import { Input } from '@/registry/dhatu/ui/input';

const quiet = cn(typography.bodySmall, 'text-muted-foreground');
const row = 'flex flex-wrap items-center justify-between gap-2';
const team = [
  { id: 'm-1', name: 'Yash Chauhan', role: 'Owner' },
  { id: 'm-2', name: 'Jonas Weber', role: 'Manager' },
  { id: 'm-3', name: 'Sam Okafor', role: 'Staff' },
  { id: 'm-4', name: 'Lena Fischer', role: 'Staff' },
];
export default function TeamDirectory({
  members = team,
  action,
}: {
  members?: { id: string; name: string; role: string }[];
  action?: ReactNode;
}) {
  const [search, setSearch] = useState('');
  const matches = members.filter((member) => member.name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <Card data-slot="team-directory" className={cn(typography.bodySmall, 'grid min-w-0 grid-cols-1 gap-4 p-5')}>
      <div className={row}>
        <h2 className={cn(typography.body, 'font-semibold')}>Studio team</h2>
        {action}
      </div>
      <Input
        type="search"
        placeholder="Find a teammate…"
        aria-label="Find a teammate"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {matches.slice(0, 4).map((member) => (
        <div key={member.id} className="flex items-center gap-3">
          <Avatar aria-hidden="true" size="md">
            <AvatarFallback>
              {member.name
                .split(' ')
                .map((part) => part[0])
                .join('')
                .slice(0, 2)
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className={cn(typography.label, 'min-w-0 truncate')}>{member.name}</span>
          <span className={cn(quiet, 'ms-auto')}>{member.role}</span>
        </div>
      ))}
      {!matches.length && <p role="status">No teammates found.</p>}
    </Card>
  );
}

'use client';

import { CircleCheck, Clock } from 'lucide-react';
import { createContext, type ReactNode, useContext } from 'react';
import { cn } from '@/lib/utils';
import type { Booking } from '@/registry/dhatu/blocks/bookings-workspace';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Avatar, AvatarFallback } from '@/registry/dhatu/ui/avatar';
import { Badge } from '@/registry/dhatu/ui/badge';
import { initials } from './data';

export const PageHeaderLevelContext = createContext<'h1' | 'h3'>('h1');

export function PageHeader({
  title,
  description,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  const Heading = useContext(PageHeaderLevelContext);
  return (
    <header className="flex flex-wrap items-end justify-between gap-form-gap">
      <div className="grid min-w-0 flex-[1_1_22rem] gap-field-gap">
        <Heading className={cn(typography.pageTitle, 'wrap-anywhere')}>{title}</Heading>
        {description && <p className={cn(typography.bodySmall, 'max-w-prose text-muted-foreground')}>{description}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  );
}

// The icon repeats what the colour says, so the status does not depend on colour alone.
export function BookingStatus({ status }: { status: Booking['status'] }) {
  const confirmed = status === 'Confirmed';
  return (
    <Badge intent={confirmed ? 'success' : 'warning'}>
      {confirmed ? <CircleCheck /> : <Clock />}
      {status}
    </Badge>
  );
}

/** A decorative avatar beside a visible name. */
export function Person({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <Avatar aria-hidden="true" size={size}>
      <AvatarFallback>{initials(name)}</AvatarFallback>
    </Avatar>
  );
}

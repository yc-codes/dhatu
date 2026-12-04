import { CalendarDays, CreditCard, Users } from 'lucide-react';
import { Sidebar, SidebarBadge, SidebarGroup, SidebarLabel, SidebarLink } from '@/registry/dhatu/ui/sidebar';

const variants = ['outline', 'ghost'] as const;

export default function SidebarVariants() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-8">
      {variants.map((variant) => (
        <Sidebar key={variant} variant={variant} aria-label={`Clinic, ${variant}`} className="w-56">
          <SidebarGroup>
            <SidebarLabel className="capitalize">{variant}</SidebarLabel>
            <SidebarLink href="/appointments" aria-current="page">
              <CalendarDays />
              Appointments
              <SidebarBadge>12</SidebarBadge>
            </SidebarLink>
            <SidebarLink href="/patients">
              <Users />
              Patients
            </SidebarLink>
            <SidebarLink href="/invoices">
              <CreditCard />
              Invoices
            </SidebarLink>
          </SidebarGroup>
        </Sidebar>
      ))}
    </div>
  );
}

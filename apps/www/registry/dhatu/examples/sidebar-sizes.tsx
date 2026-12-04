import { CalendarDays, CreditCard, Users } from 'lucide-react';
import { Sidebar, SidebarBadge, SidebarGroup, SidebarLabel, SidebarLink } from '@/registry/dhatu/ui/sidebar';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
] as const;

export default function SidebarSizes() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-8">
      {sizes.map(({ size, label }) => (
        <Sidebar key={size} size={size} aria-label={`Clinic, ${label}`} className="w-56">
          <SidebarGroup>
            <SidebarLabel>{label}</SidebarLabel>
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

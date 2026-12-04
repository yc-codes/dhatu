import { CalendarDays, CreditCard, HeartPulse, Inbox, LifeBuoy, Settings, Users } from 'lucide-react';
import {
  Sidebar,
  SidebarBadge,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLabel,
  SidebarLink,
} from '@/registry/dhatu/ui/sidebar';

export default function SidebarDemo() {
  return (
    <Sidebar aria-label="Clinic" className="w-64">
      <SidebarHeader>
        <HeartPulse />
        North Clinic
      </SidebarHeader>
      <SidebarGroup>
        <SidebarLabel>Front desk</SidebarLabel>
        <SidebarLink href="/appointments" aria-current="page">
          <CalendarDays />
          Appointments
          <SidebarBadge>12</SidebarBadge>
        </SidebarLink>
        <SidebarLink href="/patients">
          <Users />
          Patients
        </SidebarLink>
        <SidebarLink href="/messages">
          <Inbox />
          Messages
          <SidebarBadge>3</SidebarBadge>
        </SidebarLink>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarLabel>Practice</SidebarLabel>
        <SidebarLink href="/invoices">
          <CreditCard />
          Invoices
        </SidebarLink>
        <SidebarLink href="/settings">
          <Settings />
          Settings
        </SidebarLink>
      </SidebarGroup>
      <SidebarFooter>
        <SidebarLink href="/help">
          <LifeBuoy />
          Help and support
        </SidebarLink>
      </SidebarFooter>
    </Sidebar>
  );
}

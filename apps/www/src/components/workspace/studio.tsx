'use client';

import {
  Activity as ActivityIcon,
  CalendarDays,
  ChevronsUpDown,
  CreditCard,
  Inbox,
  LayoutDashboard,
  ListChecks,
  type LucideIcon,
  Settings,
  Siren,
  Sparkles,
  Tags,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { type Booking, BookingsWorkspace } from '@/registry/dhatu/blocks/bookings-workspace';
import { studioSchedule } from '@/registry/dhatu/examples/bookings-workspace-demo';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Button } from '@/registry/dhatu/ui/button';
import { Menu, MenuGroup, MenuGroupLabel, MenuItem, MenuPopup, MenuTrigger } from '@/registry/dhatu/ui/menu';
import {
  Sidebar,
  SidebarBadge,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarLabel,
  SidebarLink,
} from '@/registry/dhatu/ui/sidebar';
import { ToastProvider, ToastViewport } from '@/registry/dhatu/ui/toast';
import {
  type Activity,
  type ActivityType,
  CURRENT_USER,
  type Invoice,
  initialActivity,
  initialInvoices,
  initialMembers,
  initialThreads,
  type Member,
  type Plan,
  plans,
  type Thread,
} from './data';
import { PageHeader, Person } from './parts';

export type StudioPreferences = {
  name: string;
  locale: string;
  compact: boolean;
  showCounts: boolean;
};

const defaultPreferences: StudioPreferences = { name: 'Studio', locale: 'en-GB', compact: false, showCounts: true };

type Update<T> = (next: T | ((current: T) => T)) => void;

const StudioContext = createContext<{
  bookings: Booking[];
  save: (booking: Booking) => Promise<void>;
  preferences: StudioPreferences;
  setPreferences: (preferences: StudioPreferences) => void;
  members: Member[];
  setMembers: Update<Member[]>;
  plan: Plan;
  setPlan: (plan: Plan) => void;
  invoices: Invoice[];
  setInvoices: Update<Invoice[]>;
  threads: Thread[];
  setThreads: Update<Thread[]>;
  activity: Activity[];
  /** Adds an entry to the activity log on behalf of the signed-in user. */
  record: (type: ActivityType, text: string) => void;
  /** Puts every screen back to the data the demo starts with. */
  reset: () => void;
} | null>(null);

export function useStudio() {
  const value = useContext(StudioContext);
  if (!value) throw new Error('Studio screens require StudioShell');
  return value;
}

const navigation: { label: string; links: { href: string; label: string; icon: LucideIcon }[] }[] = [
  {
    label: 'Schedule',
    links: [
      { href: '/workspace', label: 'Overview', icon: LayoutDashboard },
      { href: '/workspace/bookings', label: 'Bookings', icon: CalendarDays },
      { href: '/workspace/agenda', label: 'Agenda', icon: ListChecks },
      { href: '/workspace/services', label: 'Services', icon: Tags },
      { href: '/workspace/inbox', label: 'Inbox', icon: Inbox },
    ],
  },
  {
    label: 'Workspace',
    links: [
      { href: '/workspace/team', label: 'Team', icon: Users },
      { href: '/workspace/billing', label: 'Billing', icon: CreditCard },
      { href: '/workspace/activity', label: 'Activity', icon: ActivityIcon },
      { href: '/workspace/settings', label: 'Settings', icon: Settings },
    ],
  },
  { label: 'Operations', links: [{ href: '/workspace/incidents', label: 'Incident queue', icon: Siren }] },
];

const isCurrent = (path: string, href: string) =>
  href === '/workspace' ? path === href : path === href || path.startsWith(`${href}/`);

export function StudioShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [bookings, setBookings] = useState(studioSchedule);
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [members, setMembers] = useState(initialMembers);
  const [plan, setPlan] = useState(plans[1]);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [threads, setThreads] = useState(initialThreads);
  const [activity, setActivity] = useState(initialActivity);

  function record(type: ActivityType, text: string) {
    setActivity((current) => {
      // New entries are stamped a minute apart from 09:00 on the studio's fixed "today".
      const minute = current.length - initialActivity.length;
      const at = new Date(Date.UTC(2026, 11, 10, 9, minute)).toISOString();
      return [{ id: `a-live-${minute}`, type, actor: CURRENT_USER, text, at }, ...current];
    });
  }
  async function save(updated: Booking) {
    if (bookings.some((row) => row.id !== updated.id && row.date === updated.date && row.time === updated.time)) {
      throw new Error('That time is already booked. Choose another start time.');
    }
    const previous = bookings.find((row) => row.id === updated.id);
    setBookings((current) => current.map((row) => (row.id === updated.id ? updated : row)));
    record(
      'Booking',
      previous?.status === 'Pending' && updated.status === 'Confirmed'
        ? `Confirmed ${updated.guest} for ${updated.service.toLowerCase()}`
        : `Updated the booking for ${updated.guest}`,
    );
  }
  function reset() {
    setBookings(studioSchedule);
    setPreferences(defaultPreferences);
    setMembers(initialMembers);
    setPlan(plans[1]);
    setInvoices(initialInvoices);
    setThreads(initialThreads);
    setActivity(initialActivity);
  }

  const counts: Record<string, number> = {
    '/workspace/bookings': bookings.filter((row) => row.status === 'Pending').length,
    '/workspace/inbox': threads.filter((thread) => thread.unread).length,
  };
  const countLabels: Record<string, string> = {
    '/workspace/bookings': 'awaiting confirmation',
    '/workspace/inbox': 'unread',
  };
  const current = navigation.flatMap((group) => group.links).find((link) => isCurrent(path, link.href));

  return (
    <StudioContext.Provider
      value={{
        bookings,
        save,
        preferences,
        setPreferences,
        members,
        setMembers,
        plan,
        setPlan,
        invoices,
        setInvoices,
        threads,
        setThreads,
        activity,
        record,
        reset,
      }}
    >
      <ToastProvider>
        <div className="mx-auto grid w-full max-w-7xl gap-section-gap px-4 py-6 sm:px-page-gutter lg:grid-cols-[15rem_minmax(0,1fr)]">
          <div className="lg:hidden">
            <Menu>
              <MenuTrigger
                render={<Button variant="outline" intent="neutral" className="w-full justify-between" />}
                aria-label={`${preferences.name} workspace navigation, ${current?.label ?? 'menu'}`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Sparkles />
                  <span className="truncate">
                    {preferences.name} / {current?.label ?? 'Menu'}
                  </span>
                </span>
                <ChevronsUpDown />
              </MenuTrigger>
              <MenuPopup>
                {navigation.map((group) => (
                  <MenuGroup key={group.label}>
                    <MenuGroupLabel>{group.label}</MenuGroupLabel>
                    {group.links.map(({ href, label, icon: Icon }) => (
                      <MenuItem
                        key={href}
                        render={<Link href={href} />}
                        aria-current={isCurrent(path, href) ? 'page' : undefined}
                        className="aria-[current]:bg-muted"
                      >
                        <Icon />
                        {label}
                        {counts[href] > 0 && (
                          <span className="ms-auto text-muted-foreground tabular-nums">{counts[href]}</span>
                        )}
                      </MenuItem>
                    ))}
                  </MenuGroup>
                ))}
              </MenuPopup>
            </Menu>
          </div>
          <Sidebar
            aria-label={`${preferences.name} workspace`}
            className="sticky top-20 hidden max-h-[calc(100dvh-6.5rem)] self-start overflow-y-auto lg:flex"
          >
            <SidebarHeader>
              <Sparkles />
              <span className="wrap-anywhere">{preferences.name}</span>
            </SidebarHeader>
            {navigation.map((group) => (
              <SidebarGroup key={group.label}>
                <SidebarLabel>{group.label}</SidebarLabel>
                {group.links.map(({ href, label, icon: Icon }) => (
                  <SidebarLink
                    key={href}
                    href={href}
                    aria-current={isCurrent(path, href) ? 'page' : undefined}
                    onClick={(event) => {
                      // SidebarLink renders a plain anchor. Routing it on the client keeps the
                      // demo's state, which a full page load would throw away.
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      router.push(href);
                    }}
                  >
                    <Icon />
                    {label}
                    {counts[href] > 0 && (
                      <SidebarBadge>
                        {counts[href]}
                        <span className="sr-only"> {countLabels[href]}</span>
                      </SidebarBadge>
                    )}
                  </SidebarLink>
                ))}
              </SidebarGroup>
            ))}
            <SidebarFooter>
              <div className="flex items-center gap-2 px-(--sidebar-link-px)">
                <Person name={CURRENT_USER} />
                <div className="grid min-w-0">
                  <span className={cn(typography.label, 'truncate')}>{CURRENT_USER}</span>
                  <span className={cn(typography.caption, 'truncate text-muted-foreground')}>
                    Owner · {plan.name} plan
                  </span>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>
          <main className="grid min-w-0 grid-cols-1 content-start gap-section-gap">{children}</main>
        </div>
        <ToastViewport />
      </ToastProvider>
    </StudioContext.Provider>
  );
}

// The shared list layout survives detail navigation, retaining the table's query, sort and page.
export function BookingPages({ children }: { children: ReactNode }) {
  const path = usePathname();
  const onList = path === '/workspace/bookings';
  const origin = useRef<HTMLAnchorElement>(null);
  const {
    bookings,
    save,
    preferences: { locale, name },
  } = useStudio();
  useEffect(() => {
    if (onList && origin.current?.isConnected) origin.current.focus();
  }, [onList]);
  const pending = bookings.filter((row) => row.status === 'Pending').length;
  return (
    <>
      <div hidden={!onList} className="grid min-w-0 gap-form-gap">
        <PageHeader
          title={`${name} schedule`}
          description={
            pending
              ? `${bookings.length} bookings, ${pending} awaiting confirmation. Edit a row to reschedule or confirm it.`
              : `${bookings.length} bookings, all confirmed.`
          }
        />
        <BookingsWorkspace
          bookings={bookings}
          onSave={save}
          locale={locale}
          renderDetailsLink={(booking) => (
            <Link
              href={`/workspace/bookings/${encodeURIComponent(booking.id)}`}
              onClick={(event) => {
                origin.current = event.currentTarget;
              }}
              className="rounded-sm text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              aria-label={`View details for ${booking.guest}`}
            >
              View
            </Link>
          )}
        />
      </div>
      {children}
    </>
  );
}

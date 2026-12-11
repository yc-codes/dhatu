// Demo data for the studio. Every screen reads these same records, so a figure on one screen can
// be traced to rows on another: the overview totals are sums of the bookings, the billing seats
// are the team list, and the activity log records what the other screens do.
import type { Booking } from '@/registry/dhatu/blocks/bookings-workspace';

/** The studio's "today". Fixed so the server and the browser render the same screen. */
export const TODAY = '2026-12-10';
export const CURRENT_USER = 'Yash Chauhan';

export const services: Record<string, { price: number; minutes: number }> = {
  'Design review': { price: 120, minutes: 60 },
  'Studio session': { price: 180, minutes: 120 },
  Consultation: { price: 60, minutes: 30 },
};

/** A service a guest typed by hand has no price list entry, so it counts as an unpriced hour. */
export function serviceOf(booking: Pick<Booking, 'service'>) {
  return services[booking.service] ?? { price: 0, minutes: 60 };
}

/** Sessions already held this week, before the live schedule starts on Thursday. */
export const earlierThisWeek = [
  { date: '2026-12-07', sessions: ['Design review', 'Design review', 'Studio session', 'Consultation'] },
  { date: '2026-12-08', sessions: ['Design review', 'Studio session', 'Consultation'] },
  {
    date: '2026-12-09',
    sessions: ['Design review', 'Design review', 'Studio session', 'Consultation', 'Consultation'],
  },
];

export const lastWeek = { sessions: 16, revenue: 1920 };
/** Five working days of eight bookable hours. */
export const weeklyCapacityHours = 40;
/** Bookings taken from 1 December up to the start of this week. */
export const bookingsEarlierThisMonth = 14;

export type Role = 'Owner' | 'Manager' | 'Staff';
export const roles: Role[] = ['Owner', 'Manager', 'Staff'];

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'Active' | 'Invited';
  lastActive: string;
}

export const initialMembers: Member[] = [
  {
    id: 'm-1',
    name: CURRENT_USER,
    email: 'yash.chauhan@example.com',
    role: 'Owner',
    status: 'Active',
    lastActive: 'Now',
  },
  {
    id: 'm-2',
    name: 'Jonas Weber',
    email: 'jonas.weber@example.com',
    role: 'Manager',
    status: 'Active',
    lastActive: '2 hours ago',
  },
  {
    id: 'm-3',
    name: 'Sam Okafor',
    email: 'sam.okafor@example.com',
    role: 'Staff',
    status: 'Active',
    lastActive: 'Yesterday',
  },
  {
    id: 'm-4',
    name: 'Lena Fischer',
    email: 'lena.fischer@example.com',
    role: 'Staff',
    status: 'Invited',
    lastActive: 'Invited 9 Dec',
  },
];

export const permissions: { label: string; detail: string; roles: Role[] }[] = [
  { label: 'View the schedule', detail: 'Bookings, agenda and services', roles: ['Owner', 'Manager', 'Staff'] },
  { label: 'Edit bookings', detail: 'Reschedule, confirm and cancel', roles: ['Owner', 'Manager', 'Staff'] },
  { label: 'Reply to guests', detail: 'Send messages from the inbox', roles: ['Owner', 'Manager', 'Staff'] },
  { label: 'Invite and remove people', detail: 'Change roles and seats', roles: ['Owner', 'Manager'] },
  { label: 'Change workspace settings', detail: 'Name, date format and lists', roles: ['Owner', 'Manager'] },
  { label: 'Manage billing', detail: 'Plan, invoices and payment method', roles: ['Owner'] },
];

export interface Plan {
  id: string;
  name: string;
  price: number;
  seats: number;
  bookings: number;
  storageGb: number;
  summary: string;
}

export const plans: Plan[] = [
  { id: 'starter', name: 'Starter', price: 0, seats: 2, bookings: 50, storageGb: 2, summary: 'For a solo practice' },
  { id: 'studio', name: 'Studio', price: 29, seats: 5, bookings: 200, storageGb: 10, summary: 'For a small team' },
  { id: 'team', name: 'Team', price: 79, seats: 15, bookings: 1000, storageGb: 50, summary: 'For several rooms' },
];

export const storageUsedGb = 3.2;

export interface Invoice {
  id: string;
  issued: string;
  amount: number;
  status: 'Paid' | 'Due';
}

export const initialInvoices: Invoice[] = [
  { id: 'INV-2026-012', issued: '2026-12-01', amount: 29, status: 'Due' },
  { id: 'INV-2026-011', issued: '2026-11-01', amount: 29, status: 'Paid' },
  { id: 'INV-2026-010', issued: '2026-10-01', amount: 29, status: 'Paid' },
  { id: 'INV-2026-009', issued: '2026-09-01', amount: 29, status: 'Paid' },
];

export interface Thread {
  id: string;
  guest: string;
  bookingId: string;
  unread: boolean;
  messages: { from: 'guest' | 'studio'; text: string; at: string }[];
}

export const initialThreads: Thread[] = [
  {
    id: 't-1',
    guest: 'Theo Park',
    bookingId: 'bk-02',
    unread: true,
    messages: [
      {
        from: 'guest',
        at: '2026-12-10T08:12:00Z',
        text: 'Morning! Something came up at work. Could we move today’s studio session from 11:00 to some time after 15:00?',
      },
    ],
  },
  {
    id: 't-2',
    guest: 'Noor Malik',
    bookingId: 'bk-05',
    unread: true,
    messages: [
      {
        from: 'guest',
        at: '2026-12-09T17:40:00Z',
        text: 'Is there parking near the studio for tomorrow’s consultation? I will be driving in with samples.',
      },
    ],
  },
  {
    id: 't-3',
    guest: 'Emi Ito',
    bookingId: 'bk-06',
    unread: false,
    messages: [
      {
        from: 'guest',
        at: '2026-12-08T10:05:00Z',
        text: 'Do I need to bring my own lights for Friday, or does the room have a kit?',
      },
      {
        from: 'studio',
        at: '2026-12-08T10:31:00Z',
        text: 'The room has two softboxes and a key light, all included. Bring anything specialist you rely on.',
      },
      { from: 'guest', at: '2026-12-08T10:33:00Z', text: 'Perfect, that covers it. Thank you!' },
    ],
  },
  {
    id: 't-4',
    guest: 'Mira Shah',
    bookingId: 'bk-01',
    unread: false,
    messages: [
      {
        from: 'studio',
        at: '2026-12-07T14:00:00Z',
        text: 'Your design review is confirmed for Thursday at 09:30. Reply here if anything changes.',
      },
      { from: 'guest', at: '2026-12-07T14:22:00Z', text: 'Thanks, see you then.' },
    ],
  },
];

export const activityTypes = ['Booking', 'Team', 'Billing', 'Settings'] as const;
export type ActivityType = (typeof activityTypes)[number];

export interface Activity {
  id: string;
  type: ActivityType;
  actor: string;
  text: string;
  at: string;
}

export const initialActivity: Activity[] = [
  {
    id: 'a-6',
    type: 'Booking',
    actor: CURRENT_USER,
    text: 'Confirmed Ada Brooks for a consultation',
    at: '2026-12-09T16:40:00Z',
  },
  {
    id: 'a-5',
    type: 'Team',
    actor: 'Jonas Weber',
    text: 'Invited Lena Fischer as Staff',
    at: '2026-12-09T11:05:00Z',
  },
  {
    id: 'a-4',
    type: 'Booking',
    actor: 'Sam Okafor',
    text: 'Moved Luis Vera to Friday at 10:00',
    at: '2026-12-08T09:12:00Z',
  },
  { id: 'a-3', type: 'Billing', actor: 'System', text: 'Issued invoice INV-2026-012', at: '2026-12-01T00:05:00Z' },
  {
    id: 'a-2',
    type: 'Settings',
    actor: CURRENT_USER,
    text: 'Changed the date format to English (United Kingdom)',
    at: '2026-11-28T13:20:00Z',
  },
  {
    id: 'a-1',
    type: 'Billing',
    actor: 'System',
    text: 'Invoice INV-2026-011 paid with Visa ending 4242',
    at: '2026-11-03T08:00:00Z',
  },
];

export function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function emailOf(name: string) {
  return `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`;
}

export function money(locale: string, amount: number) {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(amount);
}

// `medium` spells the month out as well: runtimes abbreviate some months differently ("Sep" and
// "Sept"), which would make the server and browser render different text.
export function isoDate(locale: string, iso: string, dateStyle: 'full' | 'long' | 'medium' = 'medium') {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: dateStyle === 'medium' ? 'long' : dateStyle,
    timeZone: 'UTC',
  }).format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
}

// The date and the time are joined by hand: runtimes disagree on the separator `dateStyle` plus
// `timeStyle` puts between them, which would make the server and browser render different text.
export function dateTime(locale: string, iso: string) {
  return `${isoDate(locale, iso)}, ${iso.slice(11, 16)}`;
}

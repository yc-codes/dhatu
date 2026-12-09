'use client';

import { ArrowUpRight, CalendarDays, CreditCard, LayoutDashboard, ListChecks, Settings, Users } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import Billing from '@/components/workspace/billing';
import BookingGroups from '@/components/workspace/booking-groups';
import Overview from '@/components/workspace/overview';
import { PageHeaderLevelContext } from '@/components/workspace/parts';
import SettingsScreen from '@/components/workspace/settings';
import { StudioProvider, useStudio } from '@/components/workspace/studio';
import Team from '@/components/workspace/team';
import { BookingsWorkspace } from '@/registry/dhatu/blocks/bookings-workspace';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { sectionTitle, textLink } from './styles';

const views = [
  { id: 'overview', label: 'Overview', href: '/workspace', icon: LayoutDashboard },
  { id: 'bookings', label: 'Bookings', href: '/workspace/bookings', icon: CalendarDays },
  { id: 'agenda', label: 'Agenda', href: '/workspace/agenda', icon: ListChecks },
  { id: 'billing', label: 'Billing', href: '/workspace/billing', icon: CreditCard },
  { id: 'team', label: 'Team', href: '/workspace/team', icon: Users },
  { id: 'settings', label: 'Settings', href: '/workspace/settings', icon: Settings },
] as const;

function BookingsPreview() {
  const { bookings, save, preferences } = useStudio();
  return <BookingsWorkspace bookings={bookings} onSave={save} locale={preferences.locale} />;
}

const screens = {
  overview: Overview,
  bookings: BookingsPreview,
  agenda: () => <BookingGroups groupBy="date" />,
  billing: Billing,
  team: Team,
  settings: SettingsScreen,
};

export function WorkspaceShowcase() {
  const [view, setView] = useState<(typeof views)[number]['id']>('overview');
  const active = views.find((item) => item.id === view) ?? views[0];

  return (
    <section aria-labelledby="workspace-showcase-title" className="border-t border-border py-10 sm:py-12">
      <header className="mb-6 grid gap-3">
        <h2 id="workspace-showcase-title" className={sectionTitle}>
          Components at work.
        </h2>
        <p className={`${typeScale.body} max-w-xl text-pretty text-muted-foreground`}>
          Explore a studio built with Dhatu. Confirm a booking, manage the team, or adjust settings — changes carry
          across the live preview.
        </p>
      </header>
      <StudioProvider>
        <PageHeaderLevelContext.Provider value="h3">
          <Tabs
            value={view}
            onValueChange={(value) => {
              const next = views.find((item) => item.id === value);
              if (next) setView(next.id);
            }}
            className="min-w-0 gap-3"
          >
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 max-w-full overflow-x-auto p-0.5">
                <TabsList variant="pill" aria-label="Studio preview views">
                  {views.map(({ id, label, icon: Icon }) => (
                    <TabsTab key={id} value={id} className="h-10 sm:h-9">
                      <Icon aria-hidden="true" />
                      {label}
                    </TabsTab>
                  ))}
                </TabsList>
              </div>
              <Link href={active.href} className={textLink}>
                Open {active.label.toLowerCase()} in Studio <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="min-w-0 rounded-xl border border-border bg-muted p-2 sm:p-4 lg:p-6">
              <div className="min-w-0 rounded-lg border border-border bg-background">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-lg border-b border-border bg-card px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`${typeScale.label} inline-grid size-7 place-items-center rounded-md bg-primary text-primary-foreground`}
                    >
                      ध
                    </span>
                    <span className={`${typeScale.label} font-semibold`}>Dhatu Studio</span>
                    <span className={`${typeScale.caption} text-muted-foreground`}>/ {active.label}</span>
                  </div>
                  <Badge variant="soft" intent="success">
                    Live demo
                  </Badge>
                </div>
                {views.map(({ id }) => {
                  const Screen = screens[id];
                  return (
                    <TabsPanel
                      key={id}
                      value={id}
                      className="max-h-[40rem] min-h-[24rem] min-w-0 overflow-auto rounded-none p-3 sm:p-5 lg:p-6"
                    >
                      <div className="grid min-w-0 content-start gap-section-gap">
                        <Screen />
                      </div>
                    </TabsPanel>
                  );
                })}
                <div
                  className={`${typeScale.caption} flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-3 text-muted-foreground sm:px-5`}
                >
                  <span>Sample data · Changes stay in this preview</span>
                  <span>Switch views to explore the workspace.</span>
                </div>
              </div>
            </div>
          </Tabs>
        </PageHeaderLevelContext.Provider>
      </StudioProvider>
    </section>
  );
}

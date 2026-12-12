'use client';

import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { useSyncExternalStore } from 'react';
import { Provider, type ProviderProps } from '@/components/provider';
import { SitePalette } from '@/components/site-palette';
import { baseOptions } from '@/lib/layout.shared';
import type { Palette } from '@/lib/presets';
import type { Design } from '@/lib/studio-catalogue';
import { PresetBuilder } from '../create/preset-builder';
import ActivityScreen from './activity';
import BillingScreen from './billing';
import { BookingDetail } from './booking-detail';
import BookingGroups from './booking-groups';
import { StudioCatalogue } from './catalogue';
import InboxScreen from './inbox';
import IncidentsScreen from './incidents';
import OverviewScreen from './overview';
import SettingsScreen from './settings';
import { BookingPages, StudioShell } from './studio';
import TeamScreen from './team';

export type WorkspaceScreen =
  | 'catalogue'
  | 'overview'
  | 'bookings'
  | 'booking'
  | 'agenda'
  | 'services'
  | 'inbox'
  | 'incidents'
  | 'activity'
  | 'billing'
  | 'settings'
  | 'team';

function subscribeToNavigation(notify: () => void) {
  document.addEventListener('astro:page-load', notify);
  window.addEventListener('popstate', notify);
  return () => {
    document.removeEventListener('astro:page-load', notify);
    window.removeEventListener('popstate', notify);
  };
}

/** `?thread=` on the inbox. Pages are static, so it is read in the browser after hydration. */
function useThreadParam() {
  return useSyncExternalStore(
    subscribeToNavigation,
    () => new URLSearchParams(window.location.search).get('thread') ?? undefined,
    () => undefined,
  );
}

function Screen({ screen, catalogue }: { screen: WorkspaceScreen; catalogue: Design[] }) {
  const thread = useThreadParam();
  switch (screen) {
    case 'catalogue':
      return <StudioCatalogue catalogue={catalogue} />;
    case 'overview':
      return <OverviewScreen />;
    case 'agenda':
      return <BookingGroups groupBy="date" />;
    case 'services':
      return <BookingGroups groupBy="service" />;
    case 'inbox':
      return <InboxScreen key={thread} initial={thread} />;
    case 'incidents':
      return <IncidentsScreen />;
    case 'activity':
      return <ActivityScreen />;
    case 'billing':
      return <BillingScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'team':
      return <TeamScreen />;
    default:
      return null;
  }
}

/**
 * The React island of every `/workspace` page. Each page renders it with `transition:persist="workspace"`, so the
 * studio's state (bookings, members, inbox, the bookings table's filters) survives client-side navigation, as the
 * Next layout did; only `screen` and `pathname` change.
 */
export function WorkspacePage({
  palettes,
  screen,
  bookingId,
  catalogue,
  ...props
}: ProviderProps & { palettes: Palette[]; screen: WorkspaceScreen; bookingId?: string; catalogue: Design[] }) {
  const path = useSyncExternalStore(
    subscribeToNavigation,
    () => window.location.pathname,
    () => props.pathname,
  );
  const detailId = bookingId ?? path.match(/^\/workspace\/bookings\/([^/]+)\/?$/)?.[1] ?? '';
  const bookings = screen === 'bookings' || screen === 'booking';
  return (
    <Provider {...props} pathname={path}>
      <SitePalette palettes={palettes} applyStyles={false}>
        <HomeLayout {...baseOptions()}>
          <PresetBuilder>
            <StudioShell catalogue={screen === 'catalogue'}>
              {bookings ? (
                <BookingPages>{screen === 'booking' && <BookingDetail key={detailId} id={detailId} />}</BookingPages>
              ) : (
                <Screen screen={screen} catalogue={catalogue} />
              )}
            </StudioShell>
          </PresetBuilder>
        </HomeLayout>
      </SitePalette>
    </Provider>
  );
}

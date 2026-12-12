'use client';

import Link from 'fumadocs-core/link';
import { ArrowUpRight } from 'lucide-react';
import { type ComponentType, lazy } from 'react';
import { makePrint } from '@/components/home/print';
import { usePreviewTheme } from '@/components/site-palette';
import EventTicket from '@/registry/dhatu/blocks/event-ticket';
import LaunchChecklist from '@/registry/dhatu/blocks/launch-checklist';
import NotificationSettings from '@/registry/dhatu/blocks/notification-settings';
import PlanCalculator from '@/registry/dhatu/blocks/plan-calculator';
import PrintGallery from '@/registry/dhatu/blocks/print-gallery';
import ProjectNotes from '@/registry/dhatu/blocks/project-notes';
import RevenueCard from '@/registry/dhatu/blocks/revenue-card';
import ReviewScheduler from '@/registry/dhatu/blocks/review-scheduler';
import StorageCard from '@/registry/dhatu/blocks/storage-card';
import TeamDirectory from '@/registry/dhatu/blocks/team-directory';
import TypeSpecimen from '@/registry/dhatu/blocks/type-specimen';
import VisitRating from '@/registry/dhatu/blocks/visit-rating';
import { buttonVariants } from '@/registry/dhatu/ui/button';
import { useStudio } from './studio';

function Editions() {
  const { palette } = usePreviewTheme();
  return <PrintGallery source={(form) => makePrint(form, 8, palette, false)} />;
}

function Team() {
  const { members } = useStudio();
  return (
    <TeamDirectory
      members={members}
      action={
        <Link className={buttonVariants({ size: 'sm', variant: 'outline', intent: 'neutral' })} href="/workspace/team">
          Manage <ArrowUpRight />
        </Link>
      }
    />
  );
}

// Keep the first batch server-renderable. The other examples load as their cards come into view.
export const designs: Record<string, ComponentType> = {
  'revenue-card': RevenueCard,
  'print-gallery': Editions,
  'launch-checklist': LaunchChecklist,
  'review-scheduler': ReviewScheduler,
  'team-directory': Team,
  'notification-settings': NotificationSettings,
  'event-ticket': EventTicket,
  'plan-calculator': PlanCalculator,
  'visit-rating': VisitRating,
  'type-specimen': TypeSpecimen,
  'storage-card': StorageCard,
  'project-notes': ProjectNotes,
  'chart-pie-donut': lazy(() => import('@/registry/dhatu/examples/chart-pie-donut')),
  'verification-code-demo': lazy(() => import('@/registry/dhatu/examples/verification-code-demo')),
  'chip-demo': lazy(() => import('@/registry/dhatu/examples/chip-demo')),
  'accordion-demo': lazy(() => import('@/registry/dhatu/examples/accordion-demo')),
  'chart-bar': lazy(() => import('@/registry/dhatu/examples/chart-bar')),
  'signature-pad-demo': lazy(() => import('@/registry/dhatu/examples/signature-pad-demo')),
  'menu-demo': lazy(() => import('@/registry/dhatu/examples/menu-demo')),
  'combobox-demo': lazy(() => import('@/registry/dhatu/examples/combobox-demo')),
  'tabs-demo': lazy(() => import('@/registry/dhatu/examples/tabs-demo')),
  'chart-area': lazy(() => import('@/registry/dhatu/examples/chart-area')),
  'file-picker-demo': lazy(() => import('@/registry/dhatu/examples/file-picker-demo')),
  'toggle-group-demo': lazy(() => import('@/registry/dhatu/examples/toggle-group-demo')),
  'chart-radial-gauge': lazy(() => import('@/registry/dhatu/examples/chart-radial-gauge')),
  'lightbox-demo': lazy(() => import('@/registry/dhatu/examples/lightbox-demo')),
  'radio-group-demo': lazy(() => import('@/registry/dhatu/examples/radio-group-demo')),
  'preview-card-demo': lazy(() => import('@/registry/dhatu/examples/preview-card-demo')),
  'chart-radar': lazy(() => import('@/registry/dhatu/examples/chart-radar')),
  'calendar-date-picker': lazy(() => import('@/registry/dhatu/examples/calendar-date-picker')),
  'disclosure-demo': lazy(() => import('@/registry/dhatu/examples/disclosure-demo')),
  'dialog-demo': lazy(() => import('@/registry/dhatu/examples/dialog-demo')),
  'chart-bar-negative': lazy(() => import('@/registry/dhatu/examples/chart-bar-negative')),
  'checkbox-group-demo': lazy(() => import('@/registry/dhatu/examples/checkbox-group-demo')),
  'popover-demo': lazy(() => import('@/registry/dhatu/examples/popover-demo')),
  'autocomplete-demo': lazy(() => import('@/registry/dhatu/examples/autocomplete-demo')),
  'chart-line-multiple': lazy(() => import('@/registry/dhatu/examples/chart-line-multiple')),
  'drawer-demo': lazy(() => import('@/registry/dhatu/examples/drawer-demo')),
  'combobox-multiple': lazy(() => import('@/registry/dhatu/examples/combobox-multiple')),
  'alert-icon': lazy(() => import('@/registry/dhatu/examples/alert-icon')),
  'chart-pie-rose': lazy(() => import('@/registry/dhatu/examples/chart-pie-rose')),
  'toast-demo': lazy(() => import('@/registry/dhatu/examples/toast-demo')),
  'rich-text-editor-demo': lazy(() => import('@/registry/dhatu/examples/rich-text-editor-demo')),
  'chart-bar-grouped': lazy(() => import('@/registry/dhatu/examples/chart-bar-grouped')),
  'tooltip-demo': lazy(() => import('@/registry/dhatu/examples/tooltip-demo')),
  'scroll-area-demo': lazy(() => import('@/registry/dhatu/examples/scroll-area-demo')),
  'chart-radial': lazy(() => import('@/registry/dhatu/examples/chart-radial')),
  'toggle-demo': lazy(() => import('@/registry/dhatu/examples/toggle-demo')),
};

'use client';

import { useState } from 'react';
import type { Palette } from '@/lib/presets';
import CalendarDemo from '@/registry/dhatu/examples/calendar-demo';
import DialogDemo from '@/registry/dhatu/examples/dialog-demo';
import MenuDemo from '@/registry/dhatu/examples/menu-radio-items';
import PopoverDemo from '@/registry/dhatu/examples/popover-demo';
import SelectDemo from '@/registry/dhatu/examples/select-demo';
import ToastDemo from '@/registry/dhatu/examples/toast-demo';
import { typography } from '@/registry/dhatu/lib/foundations';
import { Alert, AlertDescription, AlertTitle } from '@/registry/dhatu/ui/alert';
import { Badge } from '@/registry/dhatu/ui/badge';
import { Button } from '@/registry/dhatu/ui/button';
import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { DataTable } from '@/registry/dhatu/ui/data-table';
import { Field, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';
import { Switch } from '@/registry/dhatu/ui/switch';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/dhatu/ui/tabs';
import { Contrast } from './contrast';
import { Dashboard, StudioHeader } from './dashboard';
import { WorkspaceSettings } from './workspace-settings';

const projects = [
  ['Forma Foundry', 'Type catalogue', 'In review'],
  ['Common Ground', 'Brand identity', 'In progress'],
  ['Edition Office', 'Digital archive', 'Complete'],
  ['Parallel Press', 'Spring issue', 'In progress'],
  ['New Order', 'Retail strategy', 'In review'],
  ['Atelier Nine', 'Exhibition signage', 'Complete'],
  ['Modern Practice', 'Website', 'In progress'],
  ['Room Service', 'Typeface', 'Complete'],
].map(([client, project, status]) => ({ client, project, status }));
function Projects() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={typography.sectionTitle}>Project ledger</h2>
        <span className="text-sm text-muted-foreground" role="status">
          {selected.length} selected · {projects.length} projects
        </span>
      </div>
      <DataTable
        label="Projects"
        rows={projects}
        rowKey={(r) => r.client}
        searchText={(r) => `${r.client} ${r.project}`}
        pageSize={4}
        columns={[
          {
            id: 'select',
            header: 'Select',
            cell: (r) => (
              <Checkbox
                aria-label={`Select ${r.project}`}
                checked={selected.includes(r.client)}
                onCheckedChange={(checked) =>
                  setSelected((prev) => (checked ? [...prev, r.client] : prev.filter((id) => id !== r.client)))
                }
              />
            ),
          },
          {
            id: 'project',
            header: 'Project',
            cell: (r) => (
              <div>
                <strong>{r.project}</strong>
                <p className="text-muted-foreground">{r.client}</p>
              </div>
            ),
            compare: (a, b) => a.project.localeCompare(b.project),
          },
          {
            id: 'status',
            header: 'Status',
            cell: (r) => (
              <Badge intent={r.status === 'Complete' ? 'success' : r.status === 'In review' ? 'warning' : 'primary'}>
                {r.status}
              </Badge>
            ),
            compare: (a, b) => a.status.localeCompare(b.status),
          },
        ]}
      />
    </section>
  );
}
function Sheet() {
  const [sample, setSample] = useState('');
  return (
    <section className="grid gap-5">
      <h2 className={typography.sectionTitle}>Component sheet</h2>
      <div className="grid gap-3">
        <h3 className={typography.label}>Button treatments</h3>
        {(['solid', 'soft', 'outline', 'ghost', 'link'] as const).map((variant) => (
          <div key={variant} className="flex flex-wrap items-center gap-2 border-b border-border pb-2">
            <span className="w-14 font-mono text-xs">{variant}</span>
            {(['primary', 'neutral', 'success', 'destructive'] as const).map((intent) => (
              <Button
                size="sm"
                key={intent}
                variant={variant}
                intent={intent}
                onClick={() => setSample(`${variant} / ${intent}`)}
              >
                {intent}
              </Button>
            ))}
          </div>
        ))}
        <span role="status" className="text-xs text-muted-foreground">
          {sample && `Selected ${sample}`}
        </span>
      </div>
      <div className="grid gap-4 @xl:grid-cols-2">
        <div className="grid content-start gap-4 rounded-lg border border-border p-4">
          <h3 className={typography.label}>Booking preferences</h3>
          <Field>
            <FieldLabel>Guest name</FieldLabel>
            <Input placeholder="Alex Lee" />
          </Field>
          <SelectDemo />
          <label className="flex items-center gap-2 text-sm">
            <Checkbox defaultChecked />
            Email reminders
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Switch />
            Allow rescheduling
          </label>
          <Tabs defaultValue="draft">
            <TabsList aria-label="Booking status" variant="pill">
              <TabsTab value="draft">Draft</TabsTab>
              <TabsTab value="confirmed">Confirmed</TabsTab>
            </TabsList>
            <TabsPanel value="draft">
              <Badge intent="warning">Awaiting confirmation</Badge>
            </TabsPanel>
            <TabsPanel value="confirmed">
              <Badge intent="success">Confirmed</Badge>
            </TabsPanel>
          </Tabs>
        </div>
        <div className="grid min-w-0 justify-items-start gap-3">
          <CalendarDemo />
        </div>
      </div>
      <Alert intent="primary">
        <AlertTitle>Reminder scheduled</AlertTitle>
        <AlertDescription>Guests receive an email the day before their visit.</AlertDescription>
      </Alert>
      <div className="flex flex-wrap gap-2">
        <MenuDemo />
        <PopoverDemo />
        <DialogDemo />
        <ToastDemo />
      </div>
    </section>
  );
}
export const views = ['Overview', 'Settings', 'Projects', 'Components', 'Contrast'] as const;
export type View = (typeof views)[number];
export function Surface({ view, palette }: { view: View; palette: Palette }) {
  return (
    <div className="@container min-w-0 bg-background text-foreground">
      <StudioHeader />
      <div className="p-3 @lg:p-5">
        {view === 'Settings' ? (
          <WorkspaceSettings />
        ) : view === 'Projects' ? (
          <Projects />
        ) : view === 'Components' ? (
          <Sheet />
        ) : view === 'Contrast' ? (
          <Contrast palette={palette} />
        ) : (
          <Dashboard />
        )}
      </div>
    </div>
  );
}

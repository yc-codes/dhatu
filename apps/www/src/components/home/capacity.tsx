'use client';

import { useState } from 'react';
import { Meter, MeterIndicator, MeterLabel, MeterTrack, MeterValue } from '@/registry/dhatu/ui/meter';
import { ToggleGroup, ToggleItem } from '@/registry/dhatu/ui/toggle-group';

const series = { Week: [4, 6, 5, 8, 7], Month: [18, 24, 21, 32, 27] };
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
export function Capacity() {
  const [period, setPeriod] = useState<keyof typeof series>('Week');
  const values = series[period],
    booked = values.reduce((a, b) => a + b, 0),
    capacity = period === 'Week' ? 40 : 160;
  return (
    <>
      <ToggleGroup
        aria-label="Capacity period"
        value={[period]}
        onValueChange={(v) => {
          if (v[0] === 'Week' || v[0] === 'Month') setPeriod(v[0]);
        }}
      >
        {(['Week', 'Month'] as const).map((p) => (
          <ToggleItem key={p} value={p}>
            {p}
          </ToggleItem>
        ))}
      </ToggleGroup>
      <div className="grid grid-cols-5 gap-3">
        {values.map((v, i) => (
          <div key={days[i]} className="grid gap-1 text-center font-mono text-xs">
            <div className="flex h-24 items-end justify-center rounded-sm bg-muted">
              <span
                className="flex w-full items-start justify-center rounded-sm bg-primary pt-1 text-primary-foreground"
                style={{ height: `${(v / (capacity / 5)) * 100}%` }}
              >
                {v}
              </span>
            </div>
            {days[i]}
          </div>
        ))}
      </div>
      <Meter value={booked} max={capacity}>
        <MeterLabel>Booked slots</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </>
  );
}

'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { day: 'Mon', visits: 18 },
  { day: 'Tue', visits: 23 },
  { day: 'Wed', visits: 16 },
  { day: 'Thu', visits: 27 },
  { day: 'Fri', visits: 21 },
];

const definition = defineChart({
  marks: [barY(rows, { x: 'day', y: 'visits', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: () => scaleBand().padding(0.3) },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits by weekday" description="Completed appointments this week" definition={definition}>
      <ChartTable columns={['Day', 'Visits']} rows={rows.map((row) => [row.day, row.visits])} />
    </Chart>
  );
}

'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', visits: 404 },
  { month: 'Feb', visits: 438 },
  { month: 'Mar', visits: 486 },
  { month: 'Apr', visits: 489 },
  { month: 'May', visits: 540 },
  { month: 'Jun', visits: 583 },
];

const definition = defineChart({
  marks: [barY(rows, { x: 'month', y: 'visits', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: () => scaleBand().padding(0.3) },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Completed visits" description="January to June, all locations" definition={definition}>
      <ChartTable columns={['Month', 'Visits']} rows={rows.map((row) => [row.month, row.visits])} />
    </Chart>
  );
}

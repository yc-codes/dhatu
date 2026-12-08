'use client';

import { defineChart, lineY, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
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

// The rule at zero keeps the value axis starting at zero; lines alone fit their data.
const definition = defineChart({
  marks: [ruleY([0], { stroke: 'var(--border)' }), lineY(rows, { x: 'month', y: 'visits', points: true })],
  scales: {
    x: { scale: scalePoint },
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

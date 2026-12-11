'use client';

import { barY, defineChart, ruleY } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', change: 18 },
  { month: 'Feb', change: -6 },
  { month: 'Mar', change: 24 },
  { month: 'Apr', change: -12 },
  { month: 'May', change: 9 },
  { month: 'Jun', change: 31 },
];

const definition = defineChart({
  marks: [
    // radius.end rounds the end away from zero, so bars below zero round at the bottom.
    barY(rows, {
      x: 'month',
      y: 'change',
      maxThickness: 32,
      radius: { end: 4 },
      fill: (row) => (row.change < 0 ? 'var(--destructive)' : 'var(--ts-chart-1)'),
    }),
    ruleY([0], { strokeOpacity: 1, stroke: 'var(--border)' }),
  ],
  scales: {
    x: { scale: () => scaleBand().padding(0.3) },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Net new patients" description="New registrations minus patients who left" definition={definition}>
      <ChartTable
        columns={['Month', 'Net change']}
        rows={rows.map((row) => [row.month, row.change > 0 ? `+${row.change}` : row.change])}
      />
    </Chart>
  );
}

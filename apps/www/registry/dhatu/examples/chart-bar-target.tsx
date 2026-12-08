'use client';

import { barY, defineChart, ruleY, text } from '@tanstack/charts';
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
const target = 500;

const definition = defineChart({
  marks: [
    barY(rows, { x: 'month', y: 'visits', maxThickness: 32, radius: { end: 4 } }),
    ruleY([target], { stroke: 'var(--muted-foreground)', strokeOpacity: 1, strokeDasharray: '4 4' }),
    // Names the rule, past the last bar.
    text([{ month: 'Jun', value: target, label: 'Target' }], {
      x: 'month',
      y: 'value',
      text: 'label',
      anchor: 'start',
      dx: 22,
      fill: 'var(--muted-foreground)',
    }),
  ],
  scales: {
    x: { scale: () => scaleBand().padding(0.3) },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits against target" description="Monthly target of 500 visits" definition={definition}>
      <ChartTable
        columns={['Month', 'Visits', 'Against target']}
        rows={rows.map((row) => [row.month, row.visits, row.visits - target])}
      />
    </Chart>
  );
}

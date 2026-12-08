'use client';

import { defineChart, lineY, text } from '@tanstack/charts';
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

// The values are labelled on the points, so the value axis is hidden.
const definition = defineChart({
  marks: [
    lineY(rows, { x: 'month', y: 'visits', points: true }),
    text(rows, { x: 'month', y: 'visits', text: 'visits', dy: -12, fill: 'var(--ts-chart-1)' }),
  ],
  scales: {
    x: { scale: () => scalePoint<string>().padding(0.5), axis: { ticks: { line: false } } },
    // Zero to 600, so the line keeps a zero baseline as in the other line charts.
    y: { scale: scaleLinear().domain([0, 600]), axis: false },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Completed visits" description="January to June, with values" definition={definition}>
      <ChartTable columns={['Month', 'Visits']} rows={rows.map((row) => [row.month, row.visits])} />
    </Chart>
  );
}

'use client';

import { defineChart, lineY, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', visits: 282 },
  { month: 'Feb', visits: 417 },
  { month: 'Mar', visits: 370 },
  { month: 'Apr', visits: 480 },
  { month: 'May', visits: 540 },
  { month: 'Jun', visits: 424 },
  { month: 'Jul', visits: 482 },
  { month: 'Aug', visits: 348 },
  { month: 'Sep', visits: 450 },
  { month: 'Oct', visits: 579 },
  { month: 'Nov', visits: 505 },
  { month: 'Dec', visits: 604 },
];

// The rule at zero keeps the value axis starting at zero; lines alone fit their data.
const definition = defineChart({
  marks: [
    ruleY([0], { stroke: 'var(--border)' }),
    lineY(rows, { x: 'month', y: 'visits', points: true, strokeWidth: 2.5 }),
  ],
  scales: {
    x: { scale: scalePoint, axis: { line: false, ticks: { line: false, padding: 9 } } },
    y: {
      scale: scaleLinear,
      nice: true,
      axis: { line: false, ticks: { line: false } },
      grid: { strokeDasharray: '3 4' },
    },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Gallery visits" description="Monthly visitors to the permanent collection" definition={definition}>
      <ChartTable columns={['Month', 'Visits']} rows={rows.map((row) => [row.month, row.visits])} />
    </Chart>
  );
}

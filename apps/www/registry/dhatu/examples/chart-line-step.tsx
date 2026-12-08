'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveStepAfter } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', fee: 40 },
  { month: 'Feb', fee: 40 },
  { month: 'Mar', fee: 45 },
  { month: 'Apr', fee: 45 },
  { month: 'May', fee: 45 },
  { month: 'Jun', fee: 52 },
];

// Each value holds until the next month, then the line steps.
const stepAfter = d3Curve(curveStepAfter);

const definition = defineChart({
  marks: [lineY(rows, { x: 'month', y: 'fee', curve: stepAfter })],
  scales: {
    x: { scale: scalePoint },
    // The axis starts at $30 so the two changes are visible.
    y: {
      scale: scaleLinear().domain([30, 55]),
      grid: true,
      axis: { ticks: { format: (value: number) => `$${value}` } },
    },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Consultation fee" description="In dollars, changed twice this year" definition={definition}>
      <ChartTable columns={['Month', 'Fee']} rows={rows.map((row) => [row.month, `$${row.fee}`])} />
    </Chart>
  );
}

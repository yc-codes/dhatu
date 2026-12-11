'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveMonotoneX } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', visits: 176 },
  { month: 'Feb', visits: 280 },
  { month: 'Mar', visits: 413 },
  { month: 'Apr', visits: 240 },
  { month: 'May', visits: 325 },
  { month: 'Jun', visits: 498 },
  { month: 'Jul', visits: 510 },
  { month: 'Aug', visits: 321 },
  { month: 'Sep', visits: 239 },
  { month: 'Oct', visits: 451 },
  { month: 'Nov', visits: 485 },
  { month: 'Dec', visits: 592 },
];

// An area does not draw its upper edge, so a line is layered over it.
const smooth = d3Curve(curveMonotoneX);

const definition = defineChart({
  marks: [
    areaY(rows, { x: 'month', y: 'visits', curve: smooth, fillOpacity: 0.16 }),
    lineY(rows, { x: 'month', y: 'visits', curve: smooth, strokeWidth: 2.5 }),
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
    <Chart title="Studio visits" description="Monthly foot traffic across both locations" definition={definition}>
      <ChartTable columns={['Month', 'Visits']} rows={rows.map((row) => [row.month, row.visits])} />
    </Chart>
  );
}

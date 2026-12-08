'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveMonotoneX } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', visits: 404 },
  { month: 'Feb', visits: 438 },
  { month: 'Mar', visits: 486 },
  { month: 'Apr', visits: 489 },
  { month: 'May', visits: 540 },
  { month: 'Jun', visits: 583 },
];

// An area does not draw its upper edge, so a line is layered over it.
const smooth = d3Curve(curveMonotoneX);

const definition = defineChart({
  marks: [
    areaY(rows, { x: 'month', y: 'visits', curve: smooth, fillOpacity: 0.16 }),
    lineY(rows, { x: 'month', y: 'visits', curve: smooth }),
  ],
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

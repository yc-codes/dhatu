'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveStepAfter } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', rooms: 6 },
  { month: 'Feb', rooms: 6 },
  { month: 'Mar', rooms: 8 },
  { month: 'Apr', rooms: 8 },
  { month: 'May', rooms: 8 },
  { month: 'Jun', rooms: 11 },
];

// Each value holds until the next month, then the line steps.
const stepAfter = d3Curve(curveStepAfter);

const definition = defineChart({
  marks: [
    areaY(rows, { x: 'month', y: 'rooms', curve: stepAfter, fillOpacity: 0.16 }),
    lineY(rows, { x: 'month', y: 'rooms', curve: stepAfter }),
  ],
  scales: {
    x: { scale: scalePoint },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Rooms in use" description="Capacity changes when a location opens" definition={definition}>
      <ChartTable columns={['Month', 'Rooms']} rows={rows.map((row) => [row.month, row.rooms])} />
    </Chart>
  );
}

'use client';

import { defineChart, dot } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

// [visit length in minutes, wait in minutes]
const visits: [number, number][] = [
  [10, 4],
  [15, 6],
  [15, 3],
  [20, 9],
  [20, 7],
  [30, 12],
  [30, 8],
  [30, 15],
  [45, 14],
  [45, 19],
  [45, 11],
  [60, 22],
  [60, 17],
  [60, 26],
  [90, 31],
  [90, 24],
];

const definition = defineChart({
  marks: [dot(visits, { x: ([length]) => length, y: ([, wait]) => wait, r: 5, fillOpacity: 0.72 })],
  scales: {
    x: { scale: scaleLinear, nice: true, grid: true, axis: { label: 'Visit length (min)' } },
    y: { scale: scaleLinear, nice: true, grid: true, axis: { label: 'Wait (min)' } },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Wait time by visit length" description="Each point is one visit this morning" definition={definition}>
      <ChartTable
        columns={['Visit', 'Length (min)', 'Wait (min)']}
        rows={visits.map(([length, wait], index) => [`Visit ${index + 1}`, length, wait])}
      />
    </Chart>
  );
}

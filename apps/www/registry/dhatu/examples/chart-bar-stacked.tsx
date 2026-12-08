'use client';

import { barY, colorLegend, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const clinic = [320, 342, 365, 351, 388, 412];
const video = [84, 96, 121, 138, 152, 171];

// One row per month and channel. Bars at the same month stack in this order.
const rows = months.flatMap((month, index) => [
  { month, channel: 'In clinic', visits: clinic[index] },
  { month, channel: 'Video', visits: video[index] },
]);

const definition = defineChart({
  // radius.end rounds only the top of each stack.
  marks: [barY(rows, { x: 'month', y: 'visits', z: 'channel', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: () => scaleBand().padding(0.3) },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  color: { legend: colorLegend({ placement: 'bottom' }) },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits by channel" description="January to June, stacked" definition={definition}>
      <ChartTable
        columns={['Month', 'In clinic', 'Video']}
        rows={months.map((month, index) => [month, clinic[index], video[index]])}
      />
    </Chart>
  );
}

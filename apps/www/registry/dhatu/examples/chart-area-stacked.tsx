'use client';

import { areaY, colorLegend, defineChart, lineY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = [
  { month: 'Jan', clinic: 320, video: 84 },
  { month: 'Feb', clinic: 342, video: 96 },
  { month: 'Mar', clinic: 365, video: 121 },
  { month: 'Apr', clinic: 351, video: 138 },
  { month: 'May', clinic: 388, video: 152 },
  { month: 'Jun', clinic: 412, video: 171 },
];

// One row per month and channel. `top` is the stacked upper edge, where the line is drawn.
const rows = months.flatMap(({ month, clinic, video }) => [
  { month, channel: 'In clinic', visits: clinic, top: clinic },
  { month, channel: 'Video', visits: video, top: clinic + video },
]);

// Areas stack by channel on their own. They do not draw their upper edge, so a line is layered over each.
const definition = defineChart({
  marks: [
    areaY(rows, { x: 'month', y: 'visits', z: 'channel', fillOpacity: 0.24 }),
    lineY(rows, { x: 'month', y: 'top', z: 'channel' }),
  ],
  scales: {
    x: { scale: scalePoint },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  color: { legend: colorLegend({ placement: 'bottom' }) },
  // Each channel's own count, not the stacked edge the line sits on.
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month' },
      { field: 'channel', label: 'Channel' },
      { field: 'visits', label: 'Visits' },
    ],
  },
});

export default function Demo() {
  return (
    <Chart title="Visits by channel" description="January to June, stacked" definition={definition}>
      <ChartTable
        columns={['Month', 'In clinic', 'Video']}
        rows={months.map((row) => [row.month, row.clinic, row.video])}
      />
    </Chart>
  );
}

'use client';

import { colorLegend, defineChart, lineY, ruleY } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveMonotoneX } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = [
  { month: 'Jan', clinic: 320, video: 84 },
  { month: 'Feb', clinic: 342, video: 96 },
  { month: 'Mar', clinic: 365, video: 121 },
  { month: 'Apr', clinic: 351, video: 138 },
  { month: 'May', clinic: 388, video: 152 },
  { month: 'Jun', clinic: 412, video: 171 },
];

// One row per month and channel: the channel names the series, its colour and its legend entry.
const rows = months.flatMap(({ month, clinic, video }) => [
  { month, channel: 'In clinic', visits: clinic },
  { month, channel: 'Video', visits: video },
]);

// The rule at zero keeps the value axis starting at zero; lines alone fit their data.
const smooth = d3Curve(curveMonotoneX);

const definition = defineChart({
  marks: [
    ruleY([0], { stroke: 'var(--border)' }),
    lineY(rows, { x: 'month', y: 'visits', z: 'channel', curve: smooth }),
  ],
  scales: {
    x: { scale: scalePoint },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  color: { legend: colorLegend({ placement: 'bottom' }) },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits by channel" description="January to June" definition={definition}>
      <ChartTable
        columns={['Month', 'In clinic', 'Video']}
        rows={months.map((row) => [row.month, row.clinic, row.video])}
      />
    </Chart>
  );
}

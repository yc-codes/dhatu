'use client';

import { barY, colorLegend, defineChart, lineY } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', visits: 404, noShows: 6.2 },
  { month: 'Feb', visits: 438, noShows: 5.8 },
  { month: 'Mar', visits: 486, noShows: 5.1 },
  { month: 'Apr', visits: 489, noShows: 5.6 },
  { month: 'May', visits: 540, noShows: 4.4 },
  { month: 'Jun', visits: 583, noShows: 3.9 },
];

// Visits use the left axis. The no-show rate is bound to a second y scale on the right.
// Each mark names its series through `color`, which picks its palette colour and its legend entry.
const definition = defineChart({
  marks: [
    barY(rows, { x: 'month', y: 'visits', color: () => 'Visits', maxThickness: 32, radius: { end: 4 } }),
    lineY(rows, { x: 'month', y: 'noShows', yScale: 'rate', color: () => 'No-show rate (%)', points: true }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3), axis: { ticks: { line: false } } },
    y: { scale: scaleLinear, nice: true, grid: true },
    rate: {
      channel: 'y',
      side: 'right',
      scale: scaleLinear().domain([0, 8]),
      axis: { ticks: { format: (value: number) => `${value}%` } },
    },
  },
  color: { legend: colorLegend({ placement: 'bottom' }) },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits and no-show rate" description="January to June" definition={definition}>
      <ChartTable
        columns={['Month', 'Visits', 'No-show rate']}
        rows={rows.map((row) => [row.month, row.visits, `${row.noShows}%`])}
      />
    </Chart>
  );
}

'use client';

import { cell, colorGradientLegend, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const hours = ['9', '10', '11', '12', '13', '14', '15', '16'];
// One row per day, one value per hour.
const bookings = [
  [6, 9, 12, 7, 3, 8, 10, 5],
  [5, 8, 11, 9, 4, 7, 9, 6],
  [7, 12, 14, 8, 5, 9, 11, 4],
  [4, 7, 10, 6, 3, 6, 8, 5],
  [8, 11, 13, 5, 2, 4, 6, 2],
];

const cells = days.flatMap((day, dayIndex) =>
  hours.map((hour, hourIndex) => ({ day, hour, count: bookings[dayIndex]?.[hourIndex] ?? 0 })),
);

// The scale runs from --muted to --primary. Tokens are CSS variables, which a numeric
// interpolator cannot mix, so each value becomes a color-mix() of the two tokens and the
// browser does the mixing in the current theme.
const domain = [0, 14];
const range = ['var(--muted)', 'var(--primary)'];

function mutedToPrimary(value: number) {
  const [min = 0, max = 1] = domain;
  const share = Math.round(Math.min(1, Math.max(0, (value - min) / (max - min))) * 100);
  return `color-mix(in oklab, ${range[1]} ${share}%, ${range[0]})`;
}

const colorScale = Object.assign(mutedToPrimary, {
  copy: () => colorScale,
  domain: () => domain,
  range: () => range,
  ticks: (count: number) => Array.from({ length: count + 1 }, (_, index) => ((domain[1] ?? 1) * index) / count),
});

const definition = defineChart({
  marks: [
    cell(cells, {
      x: 'hour',
      y: 'day',
      color: 'count',
      key: (row) => `${row.day}-${row.hour}`,
      inset: 0,
      radius: 4,
      stroke: 'var(--card)',
      strokeWidth: 2,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand().domain(hours), axis: { label: 'Hour', ticks: { line: false } } },
    y: { scale: () => scaleBand().domain(days), axis: { ticks: { line: false } } },
  },
  color: {
    scale: colorScale,
    legend: colorGradientLegend({ label: 'Bookings', width: 120, placement: 'bottom' }),
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'day', label: 'Day' },
      { id: 'hour', label: 'Hour', text: (point) => `${point.datum.hour}:00` },
      { field: 'count', label: 'Bookings' },
    ],
  },
});

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Bookings by hour"
      description="Last week, by weekday and hour"
      definition={definition}
    >
      <ChartTable
        columns={['Day', ...hours.map((hour) => `${hour}:00`)]}
        rows={days.map((day, index) => [day, ...bookings[index]])}
      />
    </Chart>
  );
}

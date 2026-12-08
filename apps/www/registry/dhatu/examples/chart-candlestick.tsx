'use client';

import { barY, defineChart, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// [first, last, shortest, longest] wait of the day, in minutes.
const waits = [
  [12, 18, 6, 27],
  [18, 14, 9, 24],
  [14, 22, 11, 31],
  [22, 16, 8, 26],
  [16, 25, 12, 38],
  [25, 11, 7, 29],
];

const rows = days.map((day, index) => {
  const [first = 0, last = 0, shortest = 0, longest = 0] = waits[index] ?? [];
  return { day, first, last, shortest, longest };
});

// A day whose last wait is longer than its first rises; the others fall.
const trend = (row: (typeof rows)[number]) => (row.last >= row.first ? 'var(--success)' : 'var(--destructive)');

const definition = defineChart({
  marks: [
    // The wick runs from the shortest to the longest wait.
    decorative(link(rows, { x1: 'day', x2: 'day', y1: 'shortest', y2: 'longest', stroke: trend, strokeWidth: 1.5 })),
    // The body runs from the first to the last wait.
    barY(rows, { x: 'day', y1: 'first', y2: 'last', key: 'day', fill: trend, maxThickness: 24 }),
  ],
  scales: {
    x: { scale: () => scaleBand().padding(0.3), axis: { ticks: { line: false } } },
    y: { scale: scaleLinear, nice: true, grid: true },
  },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'first', label: 'First' },
      { field: 'last', label: 'Last' },
      { field: 'shortest', label: 'Shortest' },
      { field: 'longest', label: 'Longest' },
    ],
  },
});

export default function Demo() {
  return (
    <Chart
      title="Daily wait time range"
      description="First, last, shortest and longest wait, in minutes"
      definition={definition}
    >
      <ChartTable
        columns={['Day', 'First', 'Last', 'Shortest', 'Longest']}
        rows={days.map((day, index) => [day, ...waits[index]])}
      />
    </Chart>
  );
}

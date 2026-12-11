'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { month: 'Jan', orders: 71 },
  { month: 'Feb', orders: 154 },
  { month: 'Mar', orders: 96 },
  { month: 'Apr', orders: 175 },
  { month: 'May', orders: 124 },
  { month: 'Jun', orders: 218 },
  { month: 'Jul', orders: 141 },
  { month: 'Aug', orders: 182 },
  { month: 'Sep', orders: 96 },
  { month: 'Oct', orders: 134 },
  { month: 'Nov', orders: 202 },
  { month: 'Dec', orders: 153 },
];

const definition = defineChart({
  marks: [
    barY(rows, {
      x: 'month',
      y: 'orders',
      maxThickness: 36,
      radius: { end: 3 },
      fill: (row) => (row.month === 'Jun' ? 'var(--ts-chart-2)' : 'var(--ts-chart-1)'),
    }),
  ],
  scales: {
    x: { scale: () => scaleBand().padding(0.27), axis: { line: false, ticks: { line: false, padding: 9 } } },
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
    <Chart title="Print orders" description="June was the busiest month with 218 orders" definition={definition}>
      <ChartTable columns={['Month', 'Orders']} rows={rows.map((row) => [row.month, row.orders])} />
    </Chart>
  );
}

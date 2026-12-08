'use client';

import { barX, defineChart, text } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rows = [
  { service: 'Consultation', bookings: 412 },
  { service: 'Physiotherapy', bookings: 286 },
  { service: 'Dental check', bookings: 231 },
  { service: 'Vaccination', bookings: 174 },
  { service: 'Eye test', bookings: 96 },
];

const definition = defineChart({
  marks: [
    barX(rows, { x: 'bookings', y: 'service', maxThickness: 20, radius: { end: 4 } }),
    // The value at the end of each bar.
    text(rows, { x: 'bookings', y: 'service', text: 'bookings', anchor: 'start', dx: 6 }),
  ],
  scales: {
    // The domain keeps the most booked service at the top.
    x: { scale: scaleLinear, nice: true, grid: true },
    y: {
      scale: () =>
        scaleBand()
          .domain(rows.map((row) => row.service))
          .padding(0.3),
    },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Bookings by service" description="This quarter, most booked first" definition={definition}>
      <ChartTable columns={['Service', 'Bookings']} rows={rows.map((row) => [row.service, row.bookings])} />
    </Chart>
  );
}

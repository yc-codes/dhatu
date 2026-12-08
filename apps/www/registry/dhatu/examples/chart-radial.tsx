'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { type PolarRadiusOptions, polar, radialBarAngle, radialText } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rooms = ['Room 1', 'Room 2', 'Room 3', 'Room 4'];
const occupancy = [86, 72, 64, 41];
const rows = rooms.map((room, index) => ({ room, occupancy: occupancy[index] ?? 0, ring: index + 0.5 }));

// Room 1 is the outer ring. The rings fill the radius from 24% to 82%.
const ringRange: PolarRadiusOptions['range'] = [({ radius }) => radius * 0.82, ({ radius }) => radius * 0.24];
const angle = { scale: scaleLinear().domain([0, 100]) };
// Inner padding is twice the outer padding, so ring centres sit at index + 0.5 on the label scale below.
const radius = { scale: scaleBand<string>().domain(rooms).paddingInner(0.45).paddingOuter(0.225), range: ringRange };

const definition = defineChart({
  marks: [
    // The full-circle tracks and the room labels are background; only the bars take focus.
    decorative(
      polar({
        scales: {
          angle,
          radius,
          label: { channel: 'radius', scale: scaleLinear().domain([0, rooms.length]), range: ringRange },
        },
        marks: [
          radialBarAngle(rows, {
            radius: 'room',
            angle1: 0,
            angle2: 100,
            key: 'room',
            cornerRadius: 'full',
            fill: 'var(--muted)',
          }),
          radialText(rows, {
            angle: 0,
            radius: 'ring',
            radiusScale: 'label',
            dx: -8,
            anchor: 'end',
            baseline: 'middle',
            text: 'room',
            key: 'room',
            fill: 'currentColor',
          }),
        ],
      }),
    ),
    polar({
      scales: { angle, radius },
      marks: [
        radialBarAngle(rows, {
          radius: 'room',
          angle: 'occupancy',
          key: 'room',
          cornerRadius: 'full',
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  tooltip,
});

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Room occupancy"
      description="Share of bookable hours used this week"
      definition={definition}
    >
      <ChartTable columns={['Room', 'Occupancy']} rows={rooms.map((room, index) => [room, `${occupancy[index]}%`])} />
    </Chart>
  );
}

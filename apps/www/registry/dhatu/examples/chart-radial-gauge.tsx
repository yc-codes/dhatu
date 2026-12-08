'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { type PolarLength, polar, radialArc, radialText } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const filled = 78;

// The gauge runs clockwise from eight o'clock to four o'clock. Angles are radians from twelve o'clock.
const start = (-2 * Math.PI) / 3;
const end = (2 * Math.PI) / 3;
const width = 14;
const innerRadius: PolarLength = ({ radius }) => radius - width;

// The reading is in the centre and in the table, so the gauge takes no focus.
const definition = defineChart({
  marks: [
    decorative(
      polar({
        radiusRatio: 0.92,
        scales: {
          angle: { scale: scaleLinear().domain([0, 1]) },
          radius: { scale: scaleLinear().domain([0, 1]) },
        },
        marks: [
          radialArc([{ id: 'track', startAngle: start, endAngle: end }], {
            innerRadius,
            cornerRadius: width / 2,
            key: 'id',
            fill: 'var(--muted)',
          }),
          radialArc([{ id: 'filled', startAngle: start, endAngle: start + ((end - start) * filled) / 100 }], {
            innerRadius,
            cornerRadius: width / 2,
            key: 'id',
            color: 'id',
          }),
          radialText([{ id: 'value', text: `${filled}%` }], {
            angle: 0,
            radius: 0,
            dy: -4,
            text: 'text',
            key: 'id',
            fill: 'currentColor',
            fontSize: 32,
            fontWeight: 600,
            baseline: 'middle',
          }),
          radialText([{ id: 'name', text: 'of slots filled' }], {
            angle: 0,
            radius: 0,
            dy: 30,
            text: 'text',
            key: 'id',
            fill: 'currentColor',
            baseline: 'middle',
          }),
        ],
      }),
    ),
  ],
  scales: { x: null, y: null },
});

export default function Demo() {
  return (
    <Chart title="Slots filled" description="This week, against 240 bookable slots" definition={definition}>
      <ChartTable
        columns={['Measure', 'Value']}
        rows={[
          ['Slots filled', 187],
          ['Bookable slots', 240],
          ['Share filled', `${filled}%`],
        ]}
      />
    </Chart>
  );
}

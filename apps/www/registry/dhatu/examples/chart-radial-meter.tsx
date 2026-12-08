'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { type PolarLength, polar, radialArc, radialRule, radialText } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const score = 62;
const ticks = [0, 25, 50, 75, 100].map((value) => ({ value }));

// A half circle from nine o'clock to three o'clock. Arc angles are radians from twelve o'clock.
const start = -Math.PI / 2;
const end = Math.PI / 2;
const width = 10;
const innerRadius: PolarLength = ({ radius }) => radius - width;

// The reading is in the centre and in the table, so the meter takes no focus.
const definition = defineChart({
  marks: [
    decorative(
      polar({
        startAngle: start,
        endAngle: end,
        scales: {
          // Scores map onto the half circle, so ticks and the pointer use the score itself.
          angle: { scale: scaleLinear().domain([0, 100]) },
          radius: { scale: scaleLinear().domain([0, 1]) },
        },
        marks: [
          radialArc([{ id: 'track', startAngle: start, endAngle: end }], {
            innerRadius,
            key: 'id',
            fill: 'var(--muted)',
          }),
          radialArc([{ id: 'score', startAngle: start, endAngle: start + ((end - start) * score) / 100 }], {
            innerRadius,
            key: 'id',
            color: 'id',
          }),
          radialText(ticks, {
            angle: 'value',
            radius: 1,
            radiusOffset: -(width + 16),
            anchor: 'middle',
            baseline: 'middle',
            text: 'value',
            key: 'value',
            fill: 'currentColor',
          }),
          radialRule([{ id: 'score', value: score }], {
            angle: 'value',
            radius1: 0.44,
            radius2: 0.58,
            key: 'id',
            color: 'id',
            strokeWidth: 4,
          }),
          radialText([{ id: 'value', text: String(score) }], {
            angle: 0,
            radius: 0,
            dy: -18,
            text: 'text',
            key: 'id',
            fill: 'currentColor',
            fontSize: 28,
            fontWeight: 600,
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
    <Chart title="Wait time score" description="Out of 100, higher is better" definition={definition}>
      <ChartTable
        columns={['Measure', 'Value']}
        rows={[
          ['Wait time score', score],
          ['Maximum', 100],
        ]}
      />
    </Chart>
  );
}

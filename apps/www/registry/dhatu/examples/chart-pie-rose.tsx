'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { type PolarRadiusOptions, polar, radialBarRadius, radialText } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = [
  { name: 'Monday', value: 148 },
  { name: 'Tuesday', value: 126 },
  { name: 'Wednesday', value: 112 },
  { name: 'Thursday', value: 94 },
  { name: 'Friday', value: 71 },
];
const maximum = Math.max(...days.map((day) => day.value));

// Leaves room around the rose for the slice labels.
const radiusRatio = 0.76;
// Zero sits on a small inner ring rather than the centre, as in a rose.
const radiusRange: PolarRadiusOptions['range'] = [({ radius }) => radius * 0.2, ({ radius }) => radius];
const scales = {
  angle: { scale: () => scaleBand<string>() },
  radius: { scale: scaleLinear().domain([0, maximum]), range: radiusRange },
};

const definition = defineChart({
  marks: [
    polar({
      radiusRatio,
      scales,
      marks: [
        radialBarRadius(days, {
          angle: 'name',
          radius1: 0,
          radius2: 'value',
          color: 'name',
          key: 'name',
          cornerRadius: 4,
          stroke: 'var(--card)',
          strokeWidth: 2,
        }),
      ],
    }),
    // Each slice is named beside it, so colour is not the only signal. The labels take no focus of their own.
    decorative(
      polar({
        radiusRatio,
        scales,
        marks: [
          radialText(days, {
            angle: 'name',
            radius: 'value',
            radiusOffset: 10,
            anchor: 'outside',
            baseline: 'middle',
            text: (day) => day.name.slice(0, 3),
            key: 'name',
            fill: 'currentColor',
          }),
        ],
      }),
    ),
  ],
  scales: { x: null, y: null },
  tooltip,
});

export default function Demo() {
  return (
    <Chart
      className={typeScale.caption}
      title="Visits by weekday"
      description="June, the radius of a slice shows the count"
      definition={definition}
    >
      <ChartTable columns={['Day', 'Visits']} rows={days.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

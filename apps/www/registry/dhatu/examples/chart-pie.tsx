'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { pie, polar, radialArc, radialText } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const channels = [
  { name: 'In clinic', value: 412 },
  { name: 'Video', value: 171 },
  { name: 'Phone', value: 96 },
  { name: 'Home visit', value: 48 },
];
const slices = pie(channels, { value: 'value' });

const definition = defineChart({
  chart: ({ width }) => {
    // Reserve space for labels outside the plot on small screens.
    const radiusRatio = width < 330 ? 0.5 : 0.72;
    return {
      marks: [
        polar({
          radiusRatio,
          scales: { angle: null, radius: null },
          marks: [radialArc(slices, { color: 'name', key: 'name', stroke: 'var(--card)', strokeWidth: 2 })],
        }),
        // Each slice is named beside it, so colour is not the only signal. The labels take no focus of their own.
        decorative(
          polar({
            radiusRatio,
            scales: {
              // Slice angles are in radians, so the angle scale maps them to themselves.
              angle: { scale: scaleLinear().domain([0, 2 * Math.PI]) },
              radius: { scale: scaleLinear().domain([0, 1]) },
            },
            marks: [
              radialText(slices, {
                angle: 'angle',
                radius: 1,
                radiusOffset: 10,
                anchor: 'outside',
                baseline: 'middle',
                text: 'name',
                key: 'name',
                fill: 'currentColor',
              }),
            ],
          }),
        ),
      ],
      scales: { x: null, y: null },
      tooltip,
    };
  },
});

export default function Demo() {
  return (
    <Chart
      className={typeScale.caption}
      title="Visits by channel"
      description="June, all locations"
      definition={definition}
    >
      <ChartTable columns={['Channel', 'Visits']} rows={channels.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

'use client';

import { colorLegend, defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { pie, polar, radialArc, radialText } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const channels = [
  { name: 'In clinic', value: 412 },
  { name: 'Video', value: 171 },
  { name: 'Phone', value: 96 },
  { name: 'Home visit', value: 48 },
];
const total = channels.reduce((sum, channel) => sum + channel.value, 0);
const slices = pie(channels, { value: 'value' });
const radiusRatio = 0.92;

const definition = defineChart({
  marks: [
    polar({
      radiusRatio,
      scales: { angle: null, radius: null },
      marks: [
        radialArc(slices, {
          innerRadius: ({ radius }) => radius * 0.68,
          color: 'name',
          key: 'name',
          stroke: 'var(--card)',
          strokeWidth: 2,
        }),
      ],
    }),
    // The total sits in the hole, so the slices carry no labels of their own.
    decorative(
      polar({
        radiusRatio,
        scales: {
          angle: { scale: scaleLinear().domain([0, 1]) },
          radius: { scale: scaleLinear().domain([0, 1]) },
        },
        marks: [
          radialText([{ id: 'total', text: String(total) }], {
            angle: 0,
            radius: 0,
            dy: -8,
            text: 'text',
            key: 'id',
            fill: 'currentColor',
            fontSize: 24,
            fontWeight: 600,
            baseline: 'middle',
          }),
          radialText([{ id: 'caption', text: 'visits' }], {
            angle: 0,
            radius: 0,
            dy: 16,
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
  color: { legend: colorLegend({ placement: 'bottom' }) },
  tooltip,
});

export default function Demo() {
  return (
    <Chart title="Visits by channel" description="June, all locations" definition={definition}>
      <ChartTable columns={['Channel', 'Visits']} rows={channels.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

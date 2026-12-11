'use client';

import { areaX, defineChart, text } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const stages = [
  { name: 'Opened booking page', short: 'Opened', value: 1840 },
  { name: 'Chose a service', short: 'Service', value: 1210 },
  { name: 'Picked a time', short: 'Time', value: 860 },
  { name: 'Entered details', short: 'Details', value: 640 },
  { name: 'Confirmed', short: 'Booked', value: 583 },
];

const first = stages[0]?.value ?? 1;
// The last step narrows to 12% of the first, and the funnel takes 56% of the width.
const minWidth = first * 0.12;
const gap = 0.02;

// Each step is a trapezoid: its own value at the top, the next step's value at the bottom.
const edges = stages.flatMap((stage, index) => {
  const bottom = stages[index + 1]?.value ?? minWidth;
  return [
    { ...stage, row: index + gap, half: stage.value / 2 },
    { ...stage, row: index + 1 - gap, half: bottom / 2 },
  ];
});

const labels = stages.map((stage, index) => ({ ...stage, row: index + 0.5 }));

const definition = defineChart({
  chart: ({ width }) => ({
    marks: [
      areaX(edges, {
        x1: (edge) => -edge.half,
        x2: 'half',
        y: 'row',
        z: 'name',
        color: 'name',
        fillOpacity: 1,
        stroke: 'var(--card)',
        strokeWidth: 2,
      }),
      text(labels, {
        x: () => first / 2,
        y: 'row',
        dx: 8,
        anchor: 'start',
        text: (stage) => `${width < 420 ? stage.short : stage.name}: ${stage.value}`,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain([-first / 2, -first / 2 + first / 0.56]), axis: false },
      y: { scale: scaleLinear().domain([0, stages.length]), reverse: true, axis: false },
    },
    tooltip: {
      use: tooltip,
      items: [
        { field: 'name', label: 'Step' },
        { field: 'value', label: 'Visitors' },
      ],
    },
  }),
});

export default function Demo() {
  return (
    <Chart
      className={`${typeScale.caption} [--chart-height:18rem]`}
      title="Online booking funnel"
      description="June, visitors who reached each step"
      definition={definition}
    >
      <ChartTable
        columns={['Step', 'Visitors', 'Of first step']}
        rows={stages.map(({ name, value }) => [name, value, `${Math.round((value / stages[0].value) * 100)}%`])}
      />
    </Chart>
  );
}

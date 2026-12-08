'use client';

import { defineChart, dot, text } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

// [clinic, average wait in minutes, satisfaction out of 5, visits]
const clinics: [string, number, number, number][] = [
  ['North', 8, 4.7, 412],
  ['South', 14, 4.3, 286],
  ['East', 21, 3.8, 174],
  ['West', 11, 4.5, 331],
  ['Central', 17, 4.1, 520],
];

// Area, not radius, is proportional to the number of visits.
const radius = (visits: number) => Math.sqrt(visits) * 0.9;

const definition = defineChart({
  marks: [
    dot(clinics, {
      x: ([, wait]) => wait,
      y: ([, , score]) => score,
      r: ([, , , visits]) => visits,
      rScale: radius,
      key: ([name]) => name,
      fillOpacity: 0.6,
    }),
    // The clinic name above each bubble.
    text(clinics, {
      x: ([, wait]) => wait,
      y: ([, , score]) => score,
      text: ([name]) => name,
      key: ([name]) => name,
      dy: ([, , , visits]) => -(radius(visits) + 8),
    }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([5, 25]),
      grid: true,
      axis: { label: 'Average wait (min)', ticks: { values: [5, 10, 15, 20, 25] } },
    },
    y: {
      scale: scaleLinear().domain([3.5, 5]),
      grid: true,
      axis: { label: 'Satisfaction', ticks: { values: [3.5, 4, 4.5, 5] } },
    },
  },
  tooltip,
});

export default function Demo() {
  return (
    <Chart
      title="Satisfaction against wait time"
      description="Bubble area shows the number of visits"
      definition={definition}
    >
      <ChartTable columns={['Clinic', 'Average wait (min)', 'Satisfaction', 'Visits']} rows={clinics} />
    </Chart>
  );
}

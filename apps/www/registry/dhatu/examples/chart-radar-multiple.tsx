'use client';

import { colorLegend, defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { angleGrid, focusGroupAngle, polar, radialArea, radialGrid, radialLine } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const measures = ['Punctuality', 'Listening', 'Clarity', 'Facilities', 'Follow-up', 'Booking'];
const north = [4.6, 4.8, 4.2, 3.9, 4.1, 4.5];
const south = [4.1, 4.4, 4.6, 4.7, 3.6, 4.2];
const rows = [
  ...measures.map((measure, index) => ({ measure, score: north[index] ?? 0, location: 'North clinic' })),
  ...measures.map((measure, index) => ({ measure, score: south[index] ?? 0, location: 'South clinic' })),
];

const scales = {
  angle: { scale: scalePoint<string>().domain(measures) },
  radius: { scale: scaleLinear().domain([0, 5]) },
};

const definition = defineChart({
  chart: ({ width }) => {
    // Reserve space for labels outside the plot on small screens.
    const radiusRatio = width < 330 ? 0.5 : 0.66;
    return {
      marks: [
        // The grid and the filled area are background; the outline and its points take focus.
        decorative(
          polar({
            radiusRatio,
            scales,
            guides: [
              radialGrid({ values: [1, 2, 3, 4, 5], shape: 'polygon', stroke: 'var(--border)' }),
              angleGrid({ labels: true, labelOffset: 12, stroke: 'var(--border)' }),
            ],
            marks: [
              radialArea(rows, {
                angle: 'measure',
                radius: 'score',
                z: 'location',
                color: 'location',
                curve: curveLinearClosed,
                fillOpacity: 0.12,
              }),
            ],
          }),
        ),
        polar({
          radiusRatio,
          scales,
          marks: [
            radialLine(rows, {
              angle: 'measure',
              radius: 'score',
              z: 'location',
              color: 'location',
              curve: curveLinearClosed,
              strokeWidth: 2,
              points: true,
            }),
          ],
        }),
      ],
      scales: { x: null, y: null },
      color: { legend: colorLegend({ placement: 'bottom' }) },
      focus: focusGroupAngle,
      tooltip,
    };
  },
});

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Patient feedback by location"
      description="Average score out of 5, this quarter"
      definition={definition}
    >
      <ChartTable
        columns={['Measure', 'North clinic', 'South clinic']}
        rows={measures.map((measure, index) => [measure, north[index], south[index]])}
      />
    </Chart>
  );
}

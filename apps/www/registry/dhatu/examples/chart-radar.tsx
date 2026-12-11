'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { angleGrid, polar, radialArea, radialGrid, radialLine } from '@tanstack/charts/polar';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveLinearClosed } from 'd3-shape';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const measures = ['Punctuality', 'Listening', 'Clarity', 'Facilities', 'Follow-up', 'Booking'];
const scores = [4.6, 4.8, 4.2, 3.9, 4.1, 4.5];
const rows = measures.map((measure, index) => ({ measure, score: scores[index] ?? 0, series: 'This quarter' }));

const scales = {
  angle: { scale: scalePoint<string>().domain(measures) },
  radius: { scale: scaleLinear().domain([0, 5]) },
};

const definition = defineChart({
  chart: ({ width }) => {
    // Reserve space for labels outside the plot on small screens.
    const radiusRatio = width < 330 ? 0.5 : 0.68;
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
                color: 'series',
                key: 'measure',
                curve: curveLinearClosed,
                fillOpacity: 0.16,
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
              color: 'series',
              key: 'measure',
              curve: curveLinearClosed,
              strokeWidth: 2,
              points: true,
            }),
          ],
        }),
      ],
      scales: { x: null, y: null },
      tooltip,
    };
  },
});

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Patient feedback"
      description="Average score out of 5, this quarter"
      definition={definition}
    >
      <ChartTable columns={['Measure', 'Score']} rows={measures.map((measure, index) => [measure, scores[index]])} />
    </Chart>
  );
}

'use client';

import { defineChart, link, rect, text } from '@tanstack/charts';
import { d3Curve } from '@tanstack/charts/d3/shape';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { typeScale } from '@/registry/dhatu/lib/foundations';
import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const flows: [string, string, number][] = [
  ['Website', 'Consultation', 210],
  ['Website', 'Physiotherapy', 120],
  ['Phone', 'Consultation', 140],
  ['Phone', 'Dental check', 90],
  ['Referral', 'Physiotherapy', 110],
  ['Referral', 'Dental check', 60],
  ['Consultation', 'Attended', 318],
  ['Consultation', 'No-show', 32],
  ['Physiotherapy', 'Attended', 214],
  ['Physiotherapy', 'No-show', 16],
  ['Dental check', 'Attended', 131],
  ['Dental check', 'No-show', 19],
];
const names = [...new Set(flows.flatMap((flow) => [flow[0], flow[1]]))];

// Use shorter labels on narrow plots. The tooltip and data table keep the full names.
const shortNames: Record<string, string> = {
  Consultation: 'Consult',
  Physiotherapy: 'Physio',
  'Dental check': 'Dental',
};

const nodes = names.map((name) => ({ name }));
const links = flows.map(([source, target, value]) => ({ source, target, value }));

const definition = defineChart({
  marks: [
    sankeyDiagram({
      nodes,
      links,
      nodeKey: 'name',
      source: 'source',
      target: 'target',
      value: 'value',
      nodeWidth: 10,
      nodePadding: 14,
      inset: { top: 8, right: 66, bottom: 8, left: 8 },
      marks: ({ chart, nodes: layoutNodes, links: layoutLinks }) => [
        link(layoutLinks, {
          x1: 'x1',
          y1: 'y1',
          x2: 'x2',
          y2: 'y2',
          key: 'key',
          stroke: 'var(--muted-foreground)',
          strokeOpacity: 0.2,
          strokeWidth: (flow) => Math.max(1, flow.width),
          lineCap: 'butt',
          curve: d3Curve(curveBumpX),
        }),
        rect(layoutNodes, {
          x1: 'x0',
          x2: 'x1',
          y1: 'y0',
          y2: 'y1',
          key: 'key',
          color: 'key',
          inset: 0,
        }),
        text(layoutNodes, {
          x: (node) => node.x1 + 6,
          y: 'y',
          anchor: 'start',
          text: (node) => (chart.width < 340 ? (shortNames[node.data.name] ?? node.data.name) : node.data.name),
          key: 'key',
          fill: 'var(--muted-foreground)',
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  guides: false,
  tooltip: {
    use: tooltip,
    items: [
      {
        id: 'flow',
        label: 'Bookings',
        text: (point) =>
          point.datum.kind === 'link'
            ? `${point.datum.sourceKey} to ${point.datum.targetKey}: ${point.datum.value}`
            : `${point.datum.key}: ${point.datum.value}`,
      },
    ],
  },
});

export default function Demo() {
  return (
    <Chart
      className={`${typeScale.caption} [--chart-height:22rem]`}
      title="From booking source to outcome"
      description="June, bookings by source, service and attendance"
      definition={definition}
    >
      <ChartTable
        columns={['Flow', 'Bookings']}
        rows={flows.map(([source, target, value]) => [`${source} to ${target}`, value])}
      />
    </Chart>
  );
}

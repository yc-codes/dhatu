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

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:22rem]"
      title="From booking source to outcome"
      description="June, bookings by source, service and attendance"
      option={{
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'sankey',
            top: 8,
            bottom: 8,
            left: 8,
            right: 96,
            nodeWidth: 12,
            nodeGap: 14,
            draggable: false,
            emphasis: { focus: 'adjacency' },
            lineStyle: { opacity: 0.2, curveness: 0.5 },
            data: names.map((name) => ({ name })),
            links: flows.map(([source, target, value]) => ({ source, target, value })),
          },
        ],
      }}
    >
      <ChartTable
        columns={['Flow', 'Bookings']}
        rows={flows.map(([source, target, value]) => [`${source} to ${target}`, value])}
      />
    </Chart>
  );
}

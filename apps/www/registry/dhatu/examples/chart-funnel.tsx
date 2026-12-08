import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const stages = [
  { name: 'Opened booking page', value: 1840 },
  { name: 'Chose a service', value: 1210 },
  { name: 'Picked a time', value: 860 },
  { name: 'Entered details', value: 640 },
  { name: 'Confirmed', value: 583 },
];

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:18rem]"
      title="Online booking funnel"
      description="June, visitors who reached each step"
      option={{
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'funnel',
            name: 'Visitors',
            top: 8,
            bottom: 8,
            left: 8,
            width: '56%',
            minSize: '12%',
            gap: 2,
            label: { formatter: '{b}: {c}' },
            data: stages,
          },
        ],
      }}
    >
      <ChartTable
        columns={['Step', 'Visitors', 'Of first step']}
        rows={stages.map(({ name, value }) => [name, value, `${Math.round((value / stages[0].value) * 100)}%`])}
      />
    </Chart>
  );
}

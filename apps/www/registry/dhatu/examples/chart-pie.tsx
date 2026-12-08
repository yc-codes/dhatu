import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const channels = [
  { name: 'In clinic', value: 412 },
  { name: 'Video', value: 171 },
  { name: 'Phone', value: 96 },
  { name: 'Home visit', value: 48 },
];

export default function Demo() {
  return (
    <Chart
      title="Visits by channel"
      description="June, all locations"
      option={{
        tooltip: { trigger: 'item' },
        series: [{ type: 'pie', name: 'Visits', radius: '72%', data: channels }],
      }}
    >
      <ChartTable columns={['Channel', 'Visits']} rows={channels.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const channels = [
  { name: 'In clinic', value: 412 },
  { name: 'Video', value: 171 },
  { name: 'Phone', value: 96 },
  { name: 'Home visit', value: 48 },
];
const total = channels.reduce((sum, channel) => sum + channel.value, 0);

export default function Demo() {
  return (
    <Chart
      title="Visits by channel"
      description="June, all locations"
      option={{
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, icon: 'roundRect', itemWidth: 10, itemHeight: 10 },
        series: [
          {
            type: 'pie',
            name: 'Visits',
            radius: ['52%', '76%'],
            center: ['50%', '44%'],
            data: channels,
            // The total sits in the hole, so the slices carry no labels of their own.
            label: {
              show: true,
              position: 'center',
              formatter: `{total|${total}}\n{caption|visits}`,
              rich: { total: { fontSize: 24, fontWeight: 600 }, caption: { padding: [4, 0, 0, 0] } },
            },
            labelLine: { show: false },
            emphasis: { scale: false },
          },
        ],
      }}
    >
      <ChartTable columns={['Channel', 'Visits']} rows={channels.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

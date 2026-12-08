import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = [
  { name: 'Monday', value: 148 },
  { name: 'Tuesday', value: 126 },
  { name: 'Wednesday', value: 112 },
  { name: 'Thursday', value: 94 },
  { name: 'Friday', value: 71 },
];

export default function Demo() {
  return (
    <Chart
      title="Visits by weekday"
      description="June, the radius of a slice shows the count"
      option={{
        tooltip: { trigger: 'item' },
        series: [
          {
            type: 'pie',
            name: 'Visits',
            roseType: 'radius',
            radius: ['16%', '76%'],
            itemStyle: { borderRadius: 4 },
            data: days,
          },
        ],
      }}
    >
      <ChartTable columns={['Day', 'Visits']} rows={days.map(({ name, value }) => [name, value])} />
    </Chart>
  );
}

import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const visits = [404, 438, 486, 489, 540, 583];

export default function Demo() {
  return (
    <Chart
      title="Completed visits"
      description="January to June, with values"
      option={{
        grid: { top: 32, right: 24, bottom: 28, left: 24 },
        xAxis: { type: 'category', data: months, axisTick: { show: false } },
        yAxis: { type: 'value', show: false },
        series: [
          {
            type: 'line',
            name: 'Visits',
            data: visits,
            symbolSize: 8,
            label: { show: true, position: 'top', color: 'inherit' },
          },
        ],
      }}
    >
      <ChartTable columns={['Month', 'Visits']} rows={months.map((month, index) => [month, visits[index]])} />
    </Chart>
  );
}

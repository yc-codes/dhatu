import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const visits = [404, 438, 486, 489, 540, 583];
const target = 500;

export default function Demo() {
  return (
    <Chart
      title="Visits against target"
      description="Monthly target of 500 visits"
      option={{
        grid: { top: 16, right: 56, bottom: 28, left: 44 },
        xAxis: { type: 'category', data: months, axisTick: { show: false } },
        yAxis: { type: 'value' },
        series: [
          {
            type: 'bar',
            name: 'Visits',
            data: visits,
            barMaxWidth: 32,
            itemStyle: { borderRadius: [4, 4, 0, 0] },
            markLine: { symbol: 'none', data: [{ yAxis: target, name: 'Target' }], label: { formatter: 'Target' } },
          },
        ],
      }}
    >
      <ChartTable
        columns={['Month', 'Visits', 'Against target']}
        rows={months.map((month, index) => [month, visits[index], visits[index] - target])}
      />
    </Chart>
  );
}

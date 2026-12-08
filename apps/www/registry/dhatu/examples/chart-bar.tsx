import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const visits = [404, 438, 486, 489, 540, 583];

export default function Demo() {
  return (
    <Chart
      title="Completed visits"
      description="January to June, all locations"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 44 },
        xAxis: { type: 'category', data: months, axisTick: { show: false } },
        yAxis: { type: 'value' },
        series: [
          { type: 'bar', name: 'Visits', data: visits, barMaxWidth: 32, itemStyle: { borderRadius: [4, 4, 0, 0] } },
        ],
      }}
    >
      <ChartTable columns={['Month', 'Visits']} rows={months.map((month, index) => [month, visits[index]])} />
    </Chart>
  );
}

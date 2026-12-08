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
        xAxis: { type: 'category', data: months, boundaryGap: false },
        yAxis: { type: 'value' },
        series: [
          { type: 'line', name: 'Visits', data: visits, smooth: true, showSymbol: false, areaStyle: { opacity: 0.16 } },
        ],
      }}
    >
      <ChartTable columns={['Month', 'Visits']} rows={months.map((month, index) => [month, visits[index]])} />
    </Chart>
  );
}

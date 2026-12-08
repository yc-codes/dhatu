import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const visits = [18, 23, 16, 27, 21];

export default function Demo() {
  return (
    <Chart
      title="Visits by weekday"
      description="Completed appointments this week"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 36 },
        xAxis: { type: 'category', data: days, axisTick: { show: false } },
        yAxis: { type: 'value' },
        series: [
          { type: 'bar', name: 'Visits', data: visits, barMaxWidth: 32, itemStyle: { borderRadius: [4, 4, 0, 0] } },
        ],
      }}
    >
      <ChartTable columns={['Day', 'Visits']} rows={days.map((day, index) => [day, visits[index]])} />
    </Chart>
  );
}

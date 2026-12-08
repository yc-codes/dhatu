import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const visits = [404, 438, 486, 489, 540, 583];
const noShows = [6.2, 5.8, 5.1, 5.6, 4.4, 3.9];

export default function Demo() {
  return (
    <Chart
      title="Visits and no-show rate"
      description="January to June"
      option={{
        grid: { top: 16, right: 48, bottom: 64, left: 44 },
        legend: { bottom: 0, icon: 'roundRect', itemWidth: 10, itemHeight: 10 },
        xAxis: { type: 'category', data: months, axisTick: { show: false } },
        yAxis: [
          { type: 'value' },
          { type: 'value', max: 8, splitLine: { show: false }, axisLabel: { formatter: '{value}%' } },
        ],
        series: [
          { type: 'bar', name: 'Visits', data: visits, barMaxWidth: 32, itemStyle: { borderRadius: [4, 4, 0, 0] } },
          {
            type: 'line',
            name: 'No-show rate (%)',
            data: noShows,
            yAxisIndex: 1,
            symbolSize: 6,
          },
        ],
      }}
    >
      <ChartTable
        columns={['Month', 'Visits', 'No-show rate']}
        rows={months.map((month, index) => [month, visits[index], `${noShows[index]}%`])}
      />
    </Chart>
  );
}

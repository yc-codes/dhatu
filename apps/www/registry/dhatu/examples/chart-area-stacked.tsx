import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const clinic = [320, 342, 365, 351, 388, 412];
const video = [84, 96, 121, 138, 152, 171];

export default function Demo() {
  return (
    <Chart
      title="Visits by channel"
      description="January to June, stacked"
      option={{
        grid: { top: 16, right: 16, bottom: 64, left: 44 },
        legend: { bottom: 0, icon: 'roundRect', itemWidth: 10, itemHeight: 10 },
        xAxis: { type: 'category', data: months, boundaryGap: false },
        yAxis: { type: 'value' },
        series: [
          {
            type: 'line',
            name: 'In clinic',
            data: clinic,
            stack: 'visits',
            showSymbol: false,
            areaStyle: { opacity: 0.24 },
          },
          {
            type: 'line',
            name: 'Video',
            data: video,
            stack: 'visits',
            showSymbol: false,
            areaStyle: { opacity: 0.24 },
          },
        ],
      }}
    >
      <ChartTable
        columns={['Month', 'In clinic', 'Video']}
        rows={months.map((month, index) => [month, clinic[index], video[index]])}
      />
    </Chart>
  );
}

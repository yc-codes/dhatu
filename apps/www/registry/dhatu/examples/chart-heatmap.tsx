import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const hours = ['9', '10', '11', '12', '13', '14', '15', '16'];
// One row per day, one value per hour.
const bookings = [
  [6, 9, 12, 7, 3, 8, 10, 5],
  [5, 8, 11, 9, 4, 7, 9, 6],
  [7, 12, 14, 8, 5, 9, 11, 4],
  [4, 7, 10, 6, 3, 6, 8, 5],
  [8, 11, 13, 5, 2, 4, 6, 2],
];

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Bookings by hour"
      description="Last week, by weekday and hour"
      option={{
        grid: { top: 8, right: 16, bottom: 72, left: 44 },
        tooltip: { trigger: 'item' },
        xAxis: {
          type: 'category',
          data: hours,
          name: 'Hour',
          nameLocation: 'middle',
          nameGap: 28,
          axisTick: { show: false },
        },
        yAxis: { type: 'category', data: days, inverse: true, axisTick: { show: false } },
        visualMap: { min: 0, max: 14, orient: 'horizontal', left: 'center', bottom: 0, itemWidth: 12, itemHeight: 120 },
        series: [
          {
            type: 'heatmap',
            name: 'Bookings',
            data: bookings.flatMap((row, day) => row.map((count, hour) => [hour, day, count])),
            itemStyle: { borderRadius: 4 },
          },
        ],
      }}
    >
      <ChartTable
        columns={['Day', ...hours.map((hour) => `${hour}:00`)]}
        rows={days.map((day, index) => [day, ...bookings[index]])}
      />
    </Chart>
  );
}

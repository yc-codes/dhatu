import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// [first, last, shortest, longest] wait of the day, in minutes.
const waits = [
  [12, 18, 6, 27],
  [18, 14, 9, 24],
  [14, 22, 11, 31],
  [22, 16, 8, 26],
  [16, 25, 12, 38],
  [25, 11, 7, 29],
];

export default function Demo() {
  return (
    <Chart
      title="Daily wait time range"
      description="First, last, shortest and longest wait, in minutes"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 44 },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        xAxis: { type: 'category', data: days, axisTick: { show: false } },
        yAxis: { type: 'value', scale: true },
        series: [{ type: 'candlestick', name: 'Wait', data: waits, barMaxWidth: 24 }],
      }}
    >
      <ChartTable
        columns={['Day', 'First', 'Last', 'Shortest', 'Longest']}
        rows={days.map((day, index) => [day, ...waits[index]])}
      />
    </Chart>
  );
}

import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const visits = [
  [10, 4],
  [15, 6],
  [15, 3],
  [20, 9],
  [20, 7],
  [30, 12],
  [30, 8],
  [30, 15],
  [45, 14],
  [45, 19],
  [45, 11],
  [60, 22],
  [60, 17],
  [60, 26],
  [90, 31],
  [90, 24],
];

export default function Demo() {
  return (
    <Chart
      title="Wait time by visit length"
      description="Each point is one visit this morning"
      option={{
        grid: { top: 16, right: 16, bottom: 44, left: 52 },
        tooltip: { trigger: 'item' },
        xAxis: { type: 'value', name: 'Visit length (min)', nameLocation: 'middle', nameGap: 28 },
        yAxis: { type: 'value', name: 'Wait (min)', nameLocation: 'middle', nameGap: 32 },
        series: [{ type: 'scatter', name: 'Visits', data: visits, symbolSize: 10, itemStyle: { opacity: 0.72 } }],
      }}
    >
      <ChartTable
        columns={['Visit', 'Length (min)', 'Wait (min)']}
        rows={visits.map(([length, wait], index) => [`Visit ${index + 1}`, length, wait])}
      />
    </Chart>
  );
}

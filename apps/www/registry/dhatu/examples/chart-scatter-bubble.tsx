import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

// [average wait in minutes, satisfaction out of 5, visits]
const clinics: [string, number, number, number][] = [
  ['North', 8, 4.7, 412],
  ['South', 14, 4.3, 286],
  ['East', 21, 3.8, 174],
  ['West', 11, 4.5, 331],
  ['Central', 17, 4.1, 520],
];

export default function Demo() {
  return (
    <Chart
      title="Satisfaction against wait time"
      description="Bubble area shows the number of visits"
      option={{
        grid: { top: 24, right: 24, bottom: 44, left: 52 },
        tooltip: { trigger: 'item' },
        xAxis: {
          type: 'value',
          name: 'Average wait (min)',
          nameLocation: 'middle',
          nameGap: 28,
          min: 5,
          max: 25,
          interval: 5,
        },
        yAxis: {
          type: 'value',
          name: 'Satisfaction',
          nameLocation: 'middle',
          nameGap: 32,
          min: 3.5,
          max: 5,
          interval: 0.5,
        },
        series: [
          {
            type: 'scatter',
            name: 'Clinics',
            // Area, not radius, is proportional to the number of visits.
            data: clinics.map(([name, wait, score, visits]) => ({
              name,
              value: [wait, score, visits],
              symbolSize: Math.sqrt(visits) * 1.8,
            })),
            itemStyle: { opacity: 0.6 },
            label: { show: true, position: 'top', formatter: '{b}', color: 'inherit' },
          },
        ],
      }}
    >
      <ChartTable columns={['Clinic', 'Average wait (min)', 'Satisfaction', 'Visits']} rows={clinics} />
    </Chart>
  );
}

import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const change = [18, -6, 24, -12, 9, 31];

export default function Demo() {
  return (
    <Chart
      title="Net new patients"
      description="New registrations minus patients who left"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 44 },
        xAxis: { type: 'category', data: months, axisTick: { show: false } },
        yAxis: { type: 'value' },
        series: [
          {
            type: 'bar',
            name: 'Net change',
            barMaxWidth: 32,
            data: change.map((value) => ({
              value,
              itemStyle: { borderRadius: value < 0 ? [0, 0, 4, 4] : [4, 4, 0, 0] },
            })),
          },
        ],
      }}
    >
      <ChartTable
        columns={['Month', 'Net change']}
        rows={months.map((month, index) => [month, change[index] > 0 ? `+${change[index]}` : change[index]])}
      />
    </Chart>
  );
}

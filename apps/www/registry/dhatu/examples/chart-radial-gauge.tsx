import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const filled = 78;

export default function Demo() {
  return (
    <Chart
      title="Slots filled"
      description="This week, against 240 bookable slots"
      option={{
        tooltip: { show: false },
        series: [
          {
            type: 'gauge',
            startAngle: 210,
            endAngle: -30,
            radius: '92%',
            center: ['50%', '56%'],
            progress: { show: true, width: 14, roundCap: true },
            axisLine: { roundCap: true, lineStyle: { width: 14 } },
            pointer: { show: false },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { show: false },
            title: { offsetCenter: [0, '32%'] },
            detail: { offsetCenter: [0, '-4%'], fontSize: 32, fontWeight: 600, formatter: '{value}%' },
            data: [{ value: filled, name: 'of slots filled' }],
          },
        ],
      }}
    >
      <ChartTable
        columns={['Measure', 'Value']}
        rows={[
          ['Slots filled', 187],
          ['Bookable slots', 240],
          ['Share filled', `${filled}%`],
        ]}
      />
    </Chart>
  );
}

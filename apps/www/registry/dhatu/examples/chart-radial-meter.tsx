import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const score = 62;

export default function Demo() {
  return (
    <Chart
      title="Wait time score"
      description="Out of 100, higher is better"
      option={{
        tooltip: { show: false },
        series: [
          {
            type: 'gauge',
            startAngle: 180,
            endAngle: 0,
            radius: '100%',
            center: ['50%', '78%'],
            splitNumber: 4,
            axisLine: { lineStyle: { width: 10 } },
            progress: { show: true, width: 10 },
            pointer: { icon: 'triangle', length: '14%', width: 12, offsetCenter: [0, '-44%'] },
            axisTick: { show: false },
            splitLine: { show: false },
            axisLabel: { distance: 16 },
            detail: { offsetCenter: [0, '-12%'], fontSize: 28, fontWeight: 600 },
            data: [{ value: score }],
          },
        ],
      }}
    >
      <ChartTable
        columns={['Measure', 'Value']}
        rows={[
          ['Wait time score', score],
          ['Maximum', 100],
        ]}
      />
    </Chart>
  );
}

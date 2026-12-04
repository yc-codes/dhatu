import { Chart } from '@/registry/dhatu/ui/chart';

export default function Demo() {
  return (
    <Chart
      title="Visits by weekday"
      option={{
        grid: { top: 12, left: 40, right: 12, bottom: 32 },
        xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed'] },
        yAxis: { type: 'value' },
        series: [{ type: 'bar', data: [18, 23, 16] }],
      }}
    >
      <dl>
        {[
          ['Monday', 18],
          ['Tuesday', 23],
          ['Wednesday', 16],
        ].map(([day, count]) => (
          <div key={day} className="flex gap-3">
            <dt>{day}</dt>
            <dd>{count}</dd>
          </div>
        ))}
      </dl>
    </Chart>
  );
}

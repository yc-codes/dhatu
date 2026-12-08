import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const price = [40, 40, 45, 45, 45, 52];

export default function Demo() {
  return (
    <Chart
      title="Consultation fee"
      description="In dollars, changed twice this year"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 44 },
        xAxis: { type: 'category', data: months, boundaryGap: false },
        yAxis: { type: 'value', min: 30 },
        series: [{ type: 'line', name: 'Fee', data: price, step: 'end', showSymbol: false }],
      }}
    >
      <ChartTable columns={['Month', 'Fee']} rows={months.map((month, index) => [month, `$${price[index]}`])} />
    </Chart>
  );
}

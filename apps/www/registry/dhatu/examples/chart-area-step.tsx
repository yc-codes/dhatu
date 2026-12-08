import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const rooms = [6, 6, 8, 8, 8, 11];

export default function Demo() {
  return (
    <Chart
      title="Rooms in use"
      description="Capacity changes when a location opens"
      option={{
        grid: { top: 16, right: 16, bottom: 28, left: 44 },
        xAxis: { type: 'category', data: months, boundaryGap: false },
        yAxis: { type: 'value', minInterval: 1 },
        series: [
          { type: 'line', name: 'Rooms', data: rooms, step: 'end', showSymbol: false, areaStyle: { opacity: 0.16 } },
        ],
      }}
    >
      <ChartTable columns={['Month', 'Rooms']} rows={months.map((month, index) => [month, rooms[index]])} />
    </Chart>
  );
}

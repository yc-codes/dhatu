import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const rooms = ['Room 1', 'Room 2', 'Room 3', 'Room 4'];
const occupancy = [86, 72, 64, 41];

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Room occupancy"
      description="Share of bookable hours used this week"
      option={{
        tooltip: { trigger: 'item' },
        polar: { radius: ['24%', '82%'] },
        angleAxis: { max: 100, startAngle: 90, show: false },
        radiusAxis: {
          type: 'category',
          data: rooms,
          inverse: true,
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { interval: 0 },
        },
        series: [
          {
            type: 'bar',
            name: 'Occupancy (%)',
            coordinateSystem: 'polar',
            data: occupancy,
            roundCap: true,
            barWidth: 12,
            showBackground: true,
            backgroundStyle: { opacity: 0.12 },
          },
        ],
      }}
    >
      <ChartTable columns={['Room', 'Occupancy']} rows={rooms.map((room, index) => [room, `${occupancy[index]}%`])} />
    </Chart>
  );
}

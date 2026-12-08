import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const measures = ['Punctuality', 'Listening', 'Clarity', 'Facilities', 'Follow-up', 'Booking'];
const north = [4.6, 4.8, 4.2, 3.9, 4.1, 4.5];
const south = [4.1, 4.4, 4.6, 4.7, 3.6, 4.2];

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Patient feedback by location"
      description="Average score out of 5, this quarter"
      option={{
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, icon: 'roundRect', itemWidth: 10, itemHeight: 10 },
        radar: { radius: '62%', center: ['50%', '46%'], indicator: measures.map((name) => ({ name, max: 5 })) },
        series: [
          {
            type: 'radar',
            data: [
              { name: 'North clinic', value: north, areaStyle: { opacity: 0.12 } },
              { name: 'South clinic', value: south, areaStyle: { opacity: 0.12 } },
            ],
          },
        ],
      }}
    >
      <ChartTable
        columns={['Measure', 'North clinic', 'South clinic']}
        rows={measures.map((measure, index) => [measure, north[index], south[index]])}
      />
    </Chart>
  );
}

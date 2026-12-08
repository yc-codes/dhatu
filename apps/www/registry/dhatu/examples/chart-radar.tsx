import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const measures = ['Punctuality', 'Listening', 'Clarity', 'Facilities', 'Follow-up', 'Booking'];
const scores = [4.6, 4.8, 4.2, 3.9, 4.1, 4.5];

export default function Demo() {
  return (
    <Chart
      className="[--chart-height:20rem]"
      title="Patient feedback"
      description="Average score out of 5, this quarter"
      option={{
        tooltip: { trigger: 'item' },
        radar: { radius: '68%', indicator: measures.map((name) => ({ name, max: 5 })) },
        series: [{ type: 'radar', data: [{ name: 'This quarter', value: scores, areaStyle: { opacity: 0.16 } }] }],
      }}
    >
      <ChartTable columns={['Measure', 'Score']} rows={measures.map((measure, index) => [measure, scores[index]])} />
    </Chart>
  );
}

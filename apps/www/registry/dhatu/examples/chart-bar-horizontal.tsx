import { Chart, ChartTable } from '@/registry/dhatu/ui/chart';

const services = ['Consultation', 'Physiotherapy', 'Dental check', 'Vaccination', 'Eye test'];
const bookings = [412, 286, 231, 174, 96];

export default function Demo() {
  return (
    <Chart
      title="Bookings by service"
      description="This quarter, most booked first"
      option={{
        grid: { top: 8, right: 40, bottom: 28, left: 104 },
        xAxis: { type: 'value' },
        yAxis: { type: 'category', data: services, inverse: true, axisTick: { show: false } },
        series: [
          {
            type: 'bar',
            name: 'Bookings',
            data: bookings,
            barMaxWidth: 20,
            itemStyle: { borderRadius: [0, 4, 4, 0] },
            label: { show: true, position: 'right', color: 'inherit' },
          },
        ],
      }}
    >
      <ChartTable
        columns={['Service', 'Bookings']}
        rows={services.map((service, index) => [service, bookings[index]])}
      />
    </Chart>
  );
}

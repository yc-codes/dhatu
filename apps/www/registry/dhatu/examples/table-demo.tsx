import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dhatu/ui/table';

const visits = [
  { time: '09:30', patient: 'Asha Menon', service: 'Consultation', room: 'Room 2' },
  { time: '10:15', patient: 'Daniel Okafor', service: 'Follow-up', room: 'Room 1' },
  { time: '11:00', patient: 'Mei Tanaka', service: 'Physiotherapy', room: 'Room 4' },
];

export default function TableDemo() {
  return (
    <Table className="max-w-xl">
      <TableCaption>Scheduled visits</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Time</TableHead>
          <TableHead scope="col">Patient</TableHead>
          <TableHead scope="col">Service</TableHead>
          <TableHead scope="col">Room</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {visits.map((visit) => (
          <TableRow key={visit.time}>
            <TableCell>{visit.time}</TableCell>
            <TableCell>{visit.patient}</TableCell>
            <TableCell>{visit.service}</TableCell>
            <TableCell>{visit.room}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

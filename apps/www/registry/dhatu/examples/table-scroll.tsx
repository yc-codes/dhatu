import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

const bookings = [
  {
    id: 'BK-1182',
    guest: 'Asha Menon',
    arrives: 'Fri 14 March',
    leaves: 'Mon 17 March',
    room: 'Garden suite',
    source: 'Direct booking',
    balance: '$0.00',
  },
  {
    id: 'BK-1183',
    guest: 'Daniel Okafor',
    arrives: 'Sat 15 March',
    leaves: 'Sun 16 March',
    room: 'Standard double',
    source: 'Travel agent',
    balance: '$140.00',
  },
  {
    id: 'BK-1184',
    guest: 'Mei Tanaka',
    arrives: 'Sat 15 March',
    leaves: 'Thu 20 March',
    room: 'Family room',
    source: 'Direct booking',
    balance: '$420.00',
  },
];

export default function TableScroll() {
  return (
    <TableContainer aria-label="Bookings arriving this week" className="max-w-md rounded-lg border">
      <Table className="whitespace-nowrap">
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Booking</TableHead>
            <TableHead scope="col">Guest</TableHead>
            <TableHead scope="col">Arrives</TableHead>
            <TableHead scope="col">Leaves</TableHead>
            <TableHead scope="col">Room</TableHead>
            <TableHead scope="col">Source</TableHead>
            <TableHead scope="col" className="text-end">
              Balance
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((booking) => (
            <TableRow key={booking.id}>
              <TableHead scope="row">{booking.id}</TableHead>
              <TableCell>{booking.guest}</TableCell>
              <TableCell>{booking.arrives}</TableCell>
              <TableCell>{booking.leaves}</TableCell>
              <TableCell>{booking.room}</TableCell>
              <TableCell>{booking.source}</TableCell>
              <TableCell className="text-end">{booking.balance}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

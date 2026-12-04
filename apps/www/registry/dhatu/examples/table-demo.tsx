import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dhatu/ui/table';

export default function Demo() {
  return (
    <Table>
      <TableCaption>Scheduled visits</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Time</TableHead>
          <TableHead scope="col">Service</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>09:30</TableCell>
          <TableCell>Consultation</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

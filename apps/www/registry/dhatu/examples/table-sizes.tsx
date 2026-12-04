import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dhatu/ui/table';

const sizes = [
  { size: 'sm', label: 'Small' },
  { size: 'md', label: 'Medium' },
  { size: 'lg', label: 'Large' },
] as const;

export default function TableSizes() {
  return (
    <div className="grid w-full max-w-xl gap-8">
      {sizes.map(({ size, label }) => (
        <Table key={size} size={size}>
          <TableCaption>{label}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Invoice</TableHead>
              <TableHead scope="col">Issued</TableHead>
              <TableHead scope="col" className="text-end">
                Amount
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>INV-2041</TableCell>
              <TableCell>3 March</TableCell>
              <TableCell className="text-end">$240.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>INV-2042</TableCell>
              <TableCell>9 March</TableCell>
              <TableCell className="text-end">$85.50</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      ))}
    </div>
  );
}

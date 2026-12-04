import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/dhatu/ui/table';

const lines = [
  { item: 'Initial consultation', quantity: 1, amount: '$120.00' },
  { item: 'Physiotherapy session', quantity: 4, amount: '$260.00' },
  { item: 'Resistance band', quantity: 2, amount: '$18.00' },
];

export default function TableTotal() {
  return (
    <Table className="max-w-xl">
      <TableCaption>Invoice INV-2043</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">Item</TableHead>
          <TableHead scope="col" className="text-end">
            Quantity
          </TableHead>
          <TableHead scope="col" className="text-end">
            Amount
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lines.map((line) => (
          <TableRow key={line.item}>
            <TableCell>{line.item}</TableCell>
            <TableCell className="text-end">{line.quantity}</TableCell>
            <TableCell className="text-end">{line.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableHead scope="row" colSpan={2}>
            Total
          </TableHead>
          <TableCell className="text-end">$398.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

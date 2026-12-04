import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/registry/dhatu/ui/table';

const members = [
  { name: 'Asha Menon', role: 'Owner', seats: 12 },
  { name: 'Daniel Okafor', role: 'Admin', seats: 8 },
  { name: 'Mei Tanaka', role: 'Member', seats: 3 },
  { name: 'Lucas Ferreira', role: 'Member', seats: 1 },
];

const variants = ['lines', 'striped', 'grid'] as const;

export default function TableVariants() {
  return (
    <div className="grid w-full max-w-xl gap-8">
      {variants.map((variant) => (
        <Table key={variant} variant={variant}>
          <TableCaption className="capitalize">{variant}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col">Name</TableHead>
              <TableHead scope="col">Role</TableHead>
              <TableHead scope="col" className="text-end">
                Seats
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {members.map((member) => (
              <TableRow key={member.name}>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.role}</TableCell>
                <TableCell className="text-end">{member.seats}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ))}
    </div>
  );
}

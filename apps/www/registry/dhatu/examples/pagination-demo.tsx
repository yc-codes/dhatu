import { Pagination, PaginationLink } from '@/registry/dhatu/ui/pagination';

export default function Demo() {
  return (
    <Pagination>
      <PaginationLink href="?page=1" aria-label="Page 1" aria-current="page">
        1
      </PaginationLink>
      <PaginationLink href="?page=2" aria-label="Page 2">
        2
      </PaginationLink>
    </Pagination>
  );
}

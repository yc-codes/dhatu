import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/dhatu/ui/pagination';

const sizes = ['sm', 'md', 'lg'] as const;
const pages = [1, 2, 3];

export default function PaginationSizes() {
  return (
    <div className="grid justify-items-center gap-4">
      {sizes.map((size) => (
        <Pagination key={size} size={size} aria-label={`Patients pages, ${size}`}>
          <PaginationList>
            <PaginationItem>
              <PaginationPrevious aria-disabled="true" />
            </PaginationItem>
            {pages.map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  href={`?page=${page}`}
                  aria-label={`Page ${page}`}
                  aria-current={page === 1 ? 'page' : undefined}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="?page=2" />
            </PaginationItem>
          </PaginationList>
        </Pagination>
      ))}
    </div>
  );
}

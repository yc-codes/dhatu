import { Pagination, PaginationItem, PaginationLink, PaginationList } from '@/registry/dhatu/ui/pagination';

const variants = ['solid', 'soft', 'outline'] as const;
const pages = [1, 2, 3, 4];

export default function PaginationVariants() {
  return (
    <div className="grid gap-4">
      {variants.map((variant) => (
        <Pagination key={variant} variant={variant} aria-label={`Bookings pages, ${variant}`}>
          <PaginationList>
            {pages.map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  href={`?page=${page}`}
                  aria-label={`Page ${page}`}
                  aria-current={page === 2 ? 'page' : undefined}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
          </PaginationList>
        </Pagination>
      ))}
    </div>
  );
}

import {
  Breadcrumb,
  BreadcrumbCurrent,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/registry/dhatu/ui/breadcrumb';

const sizes = ['sm', 'md'] as const;

export default function BreadcrumbSizes() {
  return (
    <div className="grid gap-4">
      {sizes.map((size) => (
        <Breadcrumb key={size} size={size} aria-label={`Breadcrumb, ${size}`}>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/invoices">Invoices</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/invoices/2025">2025</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbCurrent>INV-2043</BreadcrumbCurrent>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ))}
    </div>
  );
}

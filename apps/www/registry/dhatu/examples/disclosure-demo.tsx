import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';

export default function DisclosureDemo() {
  return (
    <Disclosure className="max-w-md">
      <DisclosureSummary>Import requirements</DisclosureSummary>
      <DisclosureContent>
        Upload a CSV file with one appointment per row. Every row needs a patient name, a date and a start time.
      </DisclosureContent>
    </Disclosure>
  );
}

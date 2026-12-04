import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';

export default function Demo() {
  return (
    <Disclosure>
      <DisclosureSummary>Import requirements</DisclosureSummary>
      <DisclosureContent>Include a name and appointment time for every row.</DisclosureContent>
    </Disclosure>
  );
}

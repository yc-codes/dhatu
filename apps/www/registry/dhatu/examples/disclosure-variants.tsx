import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';

export default function DisclosureVariants() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Disclosure variant="outline" open>
        <DisclosureSummary>Outline</DisclosureSummary>
        <DisclosureContent>Refunds are returned to the original card within five working days.</DisclosureContent>
      </Disclosure>
      <Disclosure variant="soft" open>
        <DisclosureSummary>Soft</DisclosureSummary>
        <DisclosureContent>Deposits are kept when a booking is cancelled less than 24 hours ahead.</DisclosureContent>
      </Disclosure>
      <Disclosure variant="ghost" open>
        <DisclosureSummary>Ghost</DisclosureSummary>
        <DisclosureContent>Gift vouchers are valid for twelve months from the day they are bought.</DisclosureContent>
      </Disclosure>
    </div>
  );
}

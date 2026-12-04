import { Disclosure, DisclosureContent, DisclosureSummary } from '@/registry/dhatu/ui/disclosure';

export default function DisclosureSizes() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Disclosure size="sm" open>
        <DisclosureSummary>Small</DisclosureSummary>
        <DisclosureContent>Shown beside a form field or inside a table row.</DisclosureContent>
      </Disclosure>
      <Disclosure size="md" open>
        <DisclosureSummary>Medium</DisclosureSummary>
        <DisclosureContent>The default, for details inside a card or a settings section.</DisclosureContent>
      </Disclosure>
      <Disclosure size="lg" open>
        <DisclosureSummary>Large</DisclosureSummary>
        <DisclosureContent>For a standalone question on a help page.</DisclosureContent>
      </Disclosure>
    </div>
  );
}

import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Fieldset, FieldsetLegend } from '@/registry/dhatu/ui/fieldset';

export default function FieldsetDemo() {
  return (
    <Fieldset>
      <FieldsetLegend>Reminders</FieldsetLegend>
      <label>
        <Checkbox defaultChecked /> Email me before appointments
      </label>
    </Fieldset>
  );
}

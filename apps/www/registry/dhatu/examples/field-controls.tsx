import { Checkbox } from '@/registry/dhatu/ui/checkbox';
import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Switch } from '@/registry/dhatu/ui/switch';

export default function FieldControls() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Field name="reminders">
        <FieldLabel>
          <Switch defaultChecked />
          Send reminders
        </FieldLabel>
        <FieldDescription>Guests get an email the day before they arrive.</FieldDescription>
      </Field>
      <Field name="terms">
        <FieldLabel>
          <Checkbox />I agree to the terms
        </FieldLabel>
      </Field>
    </div>
  );
}

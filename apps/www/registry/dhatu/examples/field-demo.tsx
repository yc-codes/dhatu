import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';

export default function FieldDemo() {
  return (
    <Field name="name" className="max-w-xs">
      <FieldLabel>Display name</FieldLabel>
      <Input placeholder="Asha Rao" />
      <FieldDescription>Shown on your profile and in comments.</FieldDescription>
    </Field>
  );
}

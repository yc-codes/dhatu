import { Field, FieldDescription, FieldLabel } from '@/registry/dhatu/ui/field';
import { Textarea } from '@/registry/dhatu/ui/textarea';

export default function TextareaField() {
  return (
    <Field name="bio" className="max-w-sm">
      <FieldLabel>Bio</FieldLabel>
      <Textarea placeholder="A sentence or two about you" className="max-h-48" />
      <FieldDescription>The field grows as you type, then scrolls.</FieldDescription>
    </Field>
  );
}

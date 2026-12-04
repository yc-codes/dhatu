import { Field, FieldError, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';

export default function FieldInvalid() {
  return (
    <Field name="slug" invalid className="max-w-xs">
      <FieldLabel>Workspace URL</FieldLabel>
      <Input defaultValue="acme" />
      <FieldError match>That URL is already taken.</FieldError>
    </Field>
  );
}

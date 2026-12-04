import { Field, FieldError, FieldLabel } from '@/registry/dhatu/ui/field';
import { Input } from '@/registry/dhatu/ui/input';

export default function FieldValidation() {
  return (
    <Field name="email" validationMode="onBlur" className="max-w-xs">
      <FieldLabel>Work email</FieldLabel>
      <Input type="email" required placeholder="you@company.com" />
      <FieldError match="valueMissing">Enter your email address.</FieldError>
      <FieldError match="typeMismatch">Enter an address like name@company.com.</FieldError>
    </Field>
  );
}
